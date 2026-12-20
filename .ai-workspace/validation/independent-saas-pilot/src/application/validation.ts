import { BadRequestError, ValidationError, type ValidationIssue } from "../domain/errors.js";
import {
  SERVICE_ORDER_PRIORITIES,
  SERVICE_ORDER_STATUSES,
  type CreateServiceOrderInput,
  type ListServiceOrdersFilter,
  type ServiceOrderPriority,
  type ServiceOrderStatus,
} from "../domain/service-order.js";

const CREATE_ALLOWED_KEYS = new Set([
  "title",
  "description",
  "customerName",
  "priority",
]);

const LIST_ALLOWED_KEYS = new Set(["status", "limit"]);

function isPlainRecord(value: unknown): value is Record<string, unknown> {
  return typeof value === "object" && value !== null && !Array.isArray(value);
}

function readRequiredTrimmedString(
  record: Record<string, unknown>,
  field: string,
  minLength: number,
  maxLength: number,
  issues: ValidationIssue[],
): string {
  const raw = record[field];
  if (typeof raw !== "string") {
    issues.push({
      field,
      message: `${field} é obrigatório e deve ser texto.`,
    });
    return "";
  }
  const normalized = raw.trim();
  if (normalized.length < minLength || normalized.length > maxLength) {
    issues.push({
      field,
      message: `${field} deve ter entre ${minLength} e ${maxLength} caracteres.`,
    });
  }
  return normalized;
}

/**
 * Validates and normalizes service-order creation payloads on the server boundary.
 * Rejects unknown keys (prevents mass assignment such as organizationId or status).
 */
export function validateCreateServiceOrderInput(
  rawBody: unknown,
): CreateServiceOrderInput {
  if (!isPlainRecord(rawBody)) {
    throw new ValidationError([
      { field: "body", message: "Corpo JSON deve ser um objeto válido." },
    ]);
  }

  const issues: ValidationIssue[] = [];

  for (const key of Object.keys(rawBody)) {
    if (!CREATE_ALLOWED_KEYS.has(key)) {
      issues.push({
        field: key,
        message: `Campo desconhecido ou não permitido: "${key}".`,
      });
    }
  }

  const title = readRequiredTrimmedString(rawBody, "title", 3, 140, issues);
  const description = readRequiredTrimmedString(
    rawBody,
    "description",
    5,
    2000,
    issues,
  );
  const customerName = readRequiredTrimmedString(
    rawBody,
    "customerName",
    2,
    120,
    issues,
  );

  let priority: ServiceOrderPriority = "medium";
  if (rawBody.priority !== undefined) {
    if (
      typeof rawBody.priority !== "string" ||
      !(SERVICE_ORDER_PRIORITIES as readonly string[]).includes(rawBody.priority)
    ) {
      issues.push({
        field: "priority",
        message: `priority deve ser um de: ${SERVICE_ORDER_PRIORITIES.join(", ")}.`,
      });
    } else {
      priority = rawBody.priority as ServiceOrderPriority;
    }
  }

  if (issues.length > 0) {
    throw new ValidationError(issues);
  }

  return {
    title,
    description,
    customerName,
    priority,
  };
}

export function validateListServiceOrdersQuery(
  searchParams: URLSearchParams,
): ListServiceOrdersFilter {
  const issues: ValidationIssue[] = [];

  for (const key of searchParams.keys()) {
    if (!LIST_ALLOWED_KEYS.has(key)) {
      issues.push({
        field: key,
        message: `Parâmetro de consulta desconhecido: "${key}".`,
      });
    }
  }

  let status: ServiceOrderStatus | undefined;
  const rawStatus = searchParams.get("status");
  if (rawStatus !== null && rawStatus !== "") {
    if (!(SERVICE_ORDER_STATUSES as readonly string[]).includes(rawStatus)) {
      issues.push({
        field: "status",
        message: `status deve ser um de: ${SERVICE_ORDER_STATUSES.join(", ")}.`,
      });
    } else {
      status = rawStatus as ServiceOrderStatus;
    }
  }

  let limit = 20;
  const rawLimit = searchParams.get("limit");
  if (rawLimit !== null && rawLimit !== "") {
    if (!/^\d+$/.test(rawLimit)) {
      issues.push({
        field: "limit",
        message: "limit deve ser um inteiro entre 1 e 100.",
      });
    } else {
      const parsed = Number.parseInt(rawLimit, 10);
      if (parsed < 1 || parsed > 100) {
        issues.push({
          field: "limit",
          message: "limit deve estar entre 1 e 100.",
        });
      } else {
        limit = parsed;
      }
    }
  }

  if (issues.length > 0) {
    throw new ValidationError(issues);
  }

  if (status !== undefined) {
    return { status, limit };
  }
  return { limit };
}

export function validateServiceOrderId(rawId: string): string {
  const trimmed = rawId.trim();
  if (!/^[a-zA-Z0-9_-]{4,64}$/.test(trimmed)) {
    throw new BadRequestError("Identificador de ordem de serviço inválido.");
  }
  return trimmed;
}
