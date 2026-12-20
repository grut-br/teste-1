import assert from "node:assert/strict";
import crypto from "node:crypto";
import type { AddressInfo } from "node:net";
import test from "node:test";
import { createSignedAuthToken } from "../../src/application/auth-context.js";
import { createServiceHubServer } from "../../src/http/server.js";
import { createStructuredLogger } from "../../src/infrastructure/logger.js";
import { SqliteServiceHubRepository } from "../../src/infrastructure/sqlite-repository.js";

interface JsonResponse<T = Record<string, unknown>> {
  status: number;
  headers: Headers;
  body: T;
}

async function startTestContext() {
  const repository = new SqliteServiceHubRepository(":memory:");
  const tokenSecret = crypto.randomBytes(32).toString("hex");
  const logs: string[] = [];
  const logger = createStructuredLogger((line) => logs.push(line));

  repository.seedTenantMember({
    organizationId: "org_alpha",
    organizationName: "Alpha Climatização Ltda",
    organizationSlug: "alpha-clima",
    userId: "usr_alpha_tech",
    userEmail: "tech@alpha.test",
    userFullName: "Carlos Técnico",
    role: "technician",
  });

  repository.seedTenantMember({
    organizationId: "org_alpha",
    organizationName: "Alpha Climatização Ltda",
    organizationSlug: "alpha-clima",
    userId: "usr_alpha_viewer",
    userEmail: "viewer@alpha.test",
    userFullName: "Paula Auditora",
    role: "viewer",
  });

  repository.seedTenantMember({
    organizationId: "org_beta",
    organizationName: "Beta Elétrica ME",
    organizationSlug: "beta-eletrica",
    userId: "usr_beta_owner",
    userEmail: "owner@beta.test",
    userFullName: "Marcos Sócio",
    role: "owner",
  });

  const server = createServiceHubServer({
    repository,
    tokenSecret,
    logger,
  });

  await new Promise<void>((resolve) => {
    server.listen(0, "127.0.0.1", () => resolve());
  });

  const address = server.address() as AddressInfo;
  const baseUrl = `http://127.0.0.1:${address.port}`;

  async function request<T = Record<string, unknown>>(
    method: string,
    pathname: string,
    options: { token?: string; body?: unknown } = {},
  ): Promise<JsonResponse<T>> {
    const headers: Record<string, string> = {};
    if (options.token) {
      headers.authorization = `Bearer ${options.token}`;
    }
    let payload: string | undefined;
    if (options.body !== undefined) {
      headers["content-type"] = "application/json";
      payload = JSON.stringify(options.body);
    }

    const res = await fetch(`${baseUrl}${pathname}`, {
      method,
      headers,
      ...(payload !== undefined ? { body: payload } : {}),
    });

    const parsed = (await res.json()) as T;
    return {
      status: res.status,
      headers: res.headers,
      body: parsed,
    };
  }

  return {
    repository,
    tokenSecret,
    logs,
    request,
    close: async () => {
      await new Promise<void>((resolve, reject) => {
        server.close((err) => (err ? reject(err) : resolve()));
      });
      repository.close();
    },
  };
}

test("GET /health returns 200 OK with security headers and requestId", async () => {
  const ctx = await startTestContext();
  try {
    const res = await ctx.request<{ status: string; persistence: string }>(
      "GET",
      "/health",
    );
    assert.equal(res.status, 200);
    assert.equal(res.body.status, "ok");
    assert.equal(res.body.persistence, "sqlite");
    assert.equal(res.headers.get("x-content-type-options"), "nosniff");
    assert.equal(res.headers.get("referrer-policy"), "no-referrer");
    assert.equal(res.headers.get("cache-control"), "no-store");
    assert.ok(res.headers.get("x-request-id"));
  } finally {
    await ctx.close();
  }
});

test("rejects unauthenticated, tampered and expired tokens with 401", async () => {
  const ctx = await startTestContext();
  try {
    const noAuth = await ctx.request<{ error: { code: string } }>(
      "GET",
      "/api/v1/service-orders",
    );
    assert.equal(noAuth.status, 401);
    assert.equal(noAuth.body.error.code, "UNAUTHENTICATED");

    const validToken = createSignedAuthToken(
      { sub: "usr_alpha_tech", orgId: "org_alpha" },
      ctx.tokenSecret,
    );
    const tamperedToken = `${validToken.slice(0, -4)}AAAA`;
    const tampered = await ctx.request<{ error: { code: string } }>(
      "GET",
      "/api/v1/service-orders",
      { token: tamperedToken },
    );
    assert.equal(tampered.status, 401);

    const expiredToken = createSignedAuthToken(
      { sub: "usr_alpha_tech", orgId: "org_alpha", ttlSeconds: -10 },
      ctx.tokenSecret,
    );
    const expired = await ctx.request<{ error: { code: string } }>(
      "GET",
      "/api/v1/service-orders",
      { token: expiredToken },
    );
    assert.equal(expired.status, 401);
  } finally {
    await ctx.close();
  }
});

test("enforces RBAC deny-by-default and cross-tenant membership check with 403", async () => {
  const ctx = await startTestContext();
  try {
    const viewerToken = createSignedAuthToken(
      { sub: "usr_alpha_viewer", orgId: "org_alpha" },
      ctx.tokenSecret,
    );
    const viewerPost = await ctx.request<{ error: { code: string } }>(
      "POST",
      "/api/v1/service-orders",
      {
        token: viewerToken,
        body: {
          title: "Tentativa sem permissão",
          description: "Usuário viewer não deve criar OS.",
          customerName: "Cliente X",
        },
      },
    );
    assert.equal(viewerPost.status, 403);
    assert.equal(viewerPost.body.error.code, "FORBIDDEN");

    const crossMembershipToken = createSignedAuthToken(
      { sub: "usr_alpha_tech", orgId: "org_beta" },
      ctx.tokenSecret,
    );
    const crossMembershipRes = await ctx.request<{ error: { code: string } }>(
      "GET",
      "/api/v1/service-orders",
      { token: crossMembershipToken },
    );
    assert.equal(crossMembershipRes.status, 403);
    assert.equal(crossMembershipRes.body.error.code, "FORBIDDEN");
  } finally {
    await ctx.close();
  }
});

test("creates order with audit log, validates payload, prevents SQLi and enforces anti-IDOR isolation", async () => {
  const ctx = await startTestContext();
  try {
    const alphaTechToken = createSignedAuthToken(
      { sub: "usr_alpha_tech", orgId: "org_alpha" },
      ctx.tokenSecret,
    );
    const betaOwnerToken = createSignedAuthToken(
      { sub: "usr_beta_owner", orgId: "org_beta" },
      ctx.tokenSecret,
    );

    // 1. Invalid payload with extra field -> 422
    const invalidRes = await ctx.request<{
      error: { code: string; details: Array<{ field: string }> };
    }>("POST", "/api/v1/service-orders", {
      token: alphaTechToken,
      body: {
        title: "OS",
        description: "curto",
        customerName: "A",
        organizationId: "org_beta",
      },
    });
    assert.equal(invalidRes.status, 422);
    assert.equal(invalidRes.body.error.code, "VALIDATION_ERROR");

    // 2. Valid creation in Org Alpha (including SQLi string literal test) -> 201
    const sqliLiteral = "Cliente ' OR 1=1 -- Ltda";
    const createAlpha = await ctx.request<{
      data: {
        id: string;
        organizationId: string;
        orderNumber: number;
        customerName: string;
      };
    }>("POST", "/api/v1/service-orders", {
      token: alphaTechToken,
      body: {
        title: "Revisão de compressor industrial",
        description: "Substituição de selo mecânico e teste de pressão.",
        customerName: sqliLiteral,
        priority: "urgent",
      },
    });
    assert.equal(createAlpha.status, 201);
    assert.equal(createAlpha.body.data.organizationId, "org_alpha");
    assert.equal(createAlpha.body.data.orderNumber, 1);
    assert.equal(createAlpha.body.data.customerName, sqliLiteral);

    const alphaOrderId = createAlpha.body.data.id;
    const audits = ctx.repository.listAuditLogsByOrganization("org_alpha");
    assert.equal(audits.length, 1);
    assert.equal(audits[0]?.action, "service_order.created");
    assert.equal(audits[0]?.resourceId, alphaOrderId);

    // 3. Anti-IDOR: Org Beta querying Org Alpha's order by ID -> 404
    const crossTenantGet = await ctx.request<{ error: { code: string } }>(
      "GET",
      `/api/v1/service-orders/${alphaOrderId}`,
      { token: betaOwnerToken },
    );
    assert.equal(crossTenantGet.status, 404);
    assert.equal(crossTenantGet.body.error.code, "NOT_FOUND");

    // 4. Tenant list isolation: Org Beta sees 0 orders from Org Alpha
    const betaList = await ctx.request<{
      data: Array<{ id: string }>;
      meta: { count: number };
    }>("GET", "/api/v1/service-orders", { token: betaOwnerToken });
    assert.equal(betaList.status, 200);
    assert.equal(betaList.body.data.length, 0);
    assert.equal(betaList.body.meta.count, 0);

    // 5. Org Alpha owner/viewer reads the created order -> 200
    const alphaViewerToken = createSignedAuthToken(
      { sub: "usr_alpha_viewer", orgId: "org_alpha" },
      ctx.tokenSecret,
    );
    const alphaFetch = await ctx.request<{ data: { id: string } }>(
      "GET",
      `/api/v1/service-orders/${alphaOrderId}`,
      { token: alphaViewerToken },
    );
    assert.equal(alphaFetch.status, 200);
    assert.equal(alphaFetch.body.data.id, alphaOrderId);
  } finally {
    await ctx.close();
  }
});

test("unexpected repository error returns standardized 500 without stack trace leakage", async () => {
  const tokenSecret = crypto.randomBytes(32).toString("hex");
  const logs: string[] = [];
  const logger = createStructuredLogger((line) => logs.push(line));
  const failingRepo = {
    findMembership: () => ({
      organizationId: "org_alpha",
      organizationStatus: "active",
      userId: "usr_alpha_tech",
      userActive: true,
      membershipActive: true,
      role: "technician" as const,
    }),
    createWithAudit: () => {
      throw new Error("SQLITE_BUSY: database file /secret/internal.db locked");
    },
    listByOrganization: () => {
      throw new Error("SQLITE_BUSY: database file /secret/internal.db locked");
    },
    findByIdAndOrganization: () => null,
  };

  const server = createServiceHubServer({
    repository: failingRepo,
    tokenSecret,
    logger,
  });

  await new Promise<void>((resolve) => {
    server.listen(0, "127.0.0.1", () => resolve());
  });

  try {
    const address = server.address() as AddressInfo;
    const token = createSignedAuthToken(
      { sub: "usr_alpha_tech", orgId: "org_alpha" },
      tokenSecret,
    );
    const res = await fetch(
      `http://127.0.0.1:${address.port}/api/v1/service-orders`,
      {
        headers: { authorization: `Bearer ${token}` },
      },
    );
    const rawBody = await res.text();
    assert.equal(res.status, 500);
    assert.equal(rawBody.includes("SQLITE_BUSY"), false);
    assert.equal(rawBody.includes("/secret/internal.db"), false);
    assert.equal(rawBody.includes("stack"), false);

    const parsed = JSON.parse(rawBody) as {
      error: { code: string; requestId: string };
    };
    assert.equal(parsed.error.code, "INTERNAL_ERROR");
    assert.ok(parsed.error.requestId);
  } finally {
    await new Promise<void>((resolve, reject) => {
      server.close((err) => (err ? reject(err) : resolve()));
    });
  }
});
