import crypto from "node:crypto";
import http from "node:http";
import {
  authenticateRequestContext,
  type MembershipLookup,
} from "../application/auth-context.js";
import {
  ServiceOrderService,
  type ServiceOrderRepository,
} from "../application/service-order-service.js";
import {
  validateCreateServiceOrderInput,
  validateListServiceOrdersQuery,
  validateServiceOrderId,
} from "../application/validation.js";
import {
  BadRequestError,
  NotFoundError,
  PayloadTooLargeError,
  toPublicErrorResponse,
} from "../domain/errors.js";
import type { Logger } from "../infrastructure/logger.js";

export interface ServiceHubServerOptions {
  repository: ServiceOrderRepository & MembershipLookup;
  tokenSecret: string;
  logger: Logger;
  maxBodyBytes?: number;
}

const DEFAULT_MAX_BODY_BYTES = 64 * 1024;
const SAFE_REQUEST_ID_PATTERN = /^[a-zA-Z0-9._-]{8,64}$/;

function resolveRequestId(headerValue: string | string[] | undefined): string {
  const candidate = Array.isArray(headerValue) ? headerValue[0] : headerValue;
  if (candidate && SAFE_REQUEST_ID_PATTERN.test(candidate.trim())) {
    return candidate.trim();
  }
  return crypto.randomUUID();
}

async function readJsonBody(
  req: http.IncomingMessage,
  maxBytes: number,
): Promise<unknown> {
  const chunks: Buffer[] = [];
  let totalBytes = 0;

  for await (const chunk of req) {
    const bufferChunk = Buffer.isBuffer(chunk) ? chunk : Buffer.from(chunk);
    totalBytes += bufferChunk.length;
    if (totalBytes > maxBytes) {
      throw new PayloadTooLargeError();
    }
    chunks.push(bufferChunk);
  }

  const rawText = Buffer.concat(chunks).toString("utf8").trim();
  if (rawText.length === 0) {
    throw new BadRequestError("Corpo JSON obrigatório.", "INVALID_JSON");
  }

  try {
    return JSON.parse(rawText) as unknown;
  } catch {
    throw new BadRequestError("JSON malformado.", "INVALID_JSON");
  }
}

function sendJson(
  res: http.ServerResponse,
  statusCode: number,
  requestId: string,
  payload: unknown,
): void {
  const body = JSON.stringify(payload);
  res.writeHead(statusCode, {
    "content-type": "application/json; charset=utf-8",
    "content-length": Buffer.byteLength(body).toString(),
    "x-request-id": requestId,
    "x-content-type-options": "nosniff",
    "referrer-policy": "no-referrer",
    "cache-control": "no-store",
  });
  res.end(body);
}

export function createServiceHubServer(
  options: ServiceHubServerOptions,
): http.Server {
  const maxBodyBytes = options.maxBodyBytes ?? DEFAULT_MAX_BODY_BYTES;
  const service = new ServiceOrderService(options.repository);

  return http.createServer(async (req, res) => {
    const startedAt = Date.now();
    const requestId = resolveRequestId(req.headers["x-request-id"]);
    const method = req.method ?? "GET";
    const parsedUrl = new URL(req.url ?? "/", "http://localhost");
    const pathname = parsedUrl.pathname;

    try {
      if (method === "GET" && pathname === "/health") {
        sendJson(res, 200, requestId, {
          status: "ok",
          service: "servicehub-pilot",
          persistence: "sqlite",
          timestamp: new Date().toISOString(),
        });
        options.logger.info("http.request", {
          requestId,
          method,
          pathname,
          statusCode: 200,
          durationMs: Date.now() - startedAt,
        });
        return;
      }

      if (pathname === "/api/v1/service-orders") {
        const auth = authenticateRequestContext(
          req.headers.authorization,
          options.tokenSecret,
          options.repository,
        );

        if (method === "POST") {
          const rawBody = await readJsonBody(req, maxBodyBytes);
          const input = validateCreateServiceOrderInput(rawBody);
          const created = service.createServiceOrder(auth, input);

          sendJson(res, 201, requestId, {
            data: created,
            requestId,
          });
          options.logger.info("service_order.created", {
            requestId,
            method,
            pathname,
            organizationId: auth.organizationId,
            actorUserId: auth.userId,
            serviceOrderId: created.id,
            statusCode: 201,
            durationMs: Date.now() - startedAt,
          });
          return;
        }

        if (method === "GET") {
          const filter = validateListServiceOrdersQuery(parsedUrl.searchParams);
          const items = service.listServiceOrders(auth, filter);

          sendJson(res, 200, requestId, {
            data: items,
            meta: {
              limit: filter.limit,
              count: items.length,
            },
            requestId,
          });
          options.logger.info("service_order.listed", {
            requestId,
            method,
            pathname,
            organizationId: auth.organizationId,
            actorUserId: auth.userId,
            count: items.length,
            statusCode: 200,
            durationMs: Date.now() - startedAt,
          });
          return;
        }
      }

      const detailPrefix = "/api/v1/service-orders/";
      if (method === "GET" && pathname.startsWith(detailPrefix)) {
        const auth = authenticateRequestContext(
          req.headers.authorization,
          options.tokenSecret,
          options.repository,
        );
        const rawId = pathname.slice(detailPrefix.length);
        const serviceOrderId = validateServiceOrderId(rawId);
        const item = service.getServiceOrderById(auth, serviceOrderId);

        sendJson(res, 200, requestId, {
          data: item,
          requestId,
        });
        options.logger.info("service_order.fetched", {
          requestId,
          method,
          pathname,
          organizationId: auth.organizationId,
          actorUserId: auth.userId,
          serviceOrderId: item.id,
          statusCode: 200,
          durationMs: Date.now() - startedAt,
        });
        return;
      }

      throw new NotFoundError("Endpoint não encontrado.");
    } catch (error) {
      const publicError = toPublicErrorResponse(error, requestId);

      if (publicError.statusCode >= 500) {
        options.logger.error("http.internal_error", {
          requestId,
          method,
          pathname,
          statusCode: publicError.statusCode,
          errorName: error instanceof Error ? error.name : "UnknownError",
          errorMessage: error instanceof Error ? error.message : String(error),
          durationMs: Date.now() - startedAt,
        });
      } else {
        options.logger.warn("http.client_error", {
          requestId,
          method,
          pathname,
          statusCode: publicError.statusCode,
          errorCode: publicError.body.error.code,
          durationMs: Date.now() - startedAt,
        });
      }

      sendJson(res, publicError.statusCode, requestId, publicError.body);
    }
  });
}
