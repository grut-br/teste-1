import assert from "node:assert/strict";
import test from "node:test";
import {
  validateCreateServiceOrderInput,
  validateListServiceOrdersQuery,
} from "../../src/application/validation.js";
import {
  AuthorizationError,
  ValidationError,
  toPublicErrorResponse,
} from "../../src/domain/errors.js";
import { assertPermission } from "../../src/domain/service-order.js";
import { createStructuredLogger } from "../../src/infrastructure/logger.js";

test("validateCreateServiceOrderInput normalizes valid payload and applies default priority", () => {
  const result = validateCreateServiceOrderInput({
    title: "  Manutenção preventiva ar-condicionado  ",
    description: "  Limpeza completa de filtros e verificação de gás. ",
    customerName: "  Padaria Estrela  ",
  });

  assert.deepEqual(result, {
    title: "Manutenção preventiva ar-condicionado",
    description: "Limpeza completa de filtros e verificação de gás.",
    customerName: "Padaria Estrela",
    priority: "medium",
  });
});

test("validateCreateServiceOrderInput rejects unknown fields (anti-mass-assignment)", () => {
  assert.throws(
    () =>
      validateCreateServiceOrderInput({
        title: "Troca de disjuntor",
        description: "Quadro elétrico principal da loja.",
        customerName: "Mercado Silva",
        organizationId: "org_hijack",
        status: "completed",
      }),
    (error: unknown) => {
      assert.ok(error instanceof ValidationError);
      assert.equal(error.statusCode, 422);
      const fields = error.details?.map((issue) => issue.field) ?? [];
      assert.ok(fields.includes("organizationId"));
      assert.ok(fields.includes("status"));
      return true;
    },
  );
});

test("validateListServiceOrdersQuery rejects unknown query params and out-of-range limit", () => {
  const params = new URLSearchParams("status=invalid&limit=500&orgId=hack");
  assert.throws(
    () => validateListServiceOrdersQuery(params),
    (error: unknown) => {
      assert.ok(error instanceof ValidationError);
      assert.equal(error.details?.length, 3);
      return true;
    },
  );
});

test("RBAC enforces deny-by-default permissions for viewer vs technician", () => {
  assert.doesNotThrow(() => assertPermission("technician", "service_order:create"));
  assert.doesNotThrow(() => assertPermission("viewer", "service_order:read"));
  assert.throws(
    () => assertPermission("viewer", "service_order:create"),
    AuthorizationError,
  );
});

test("toPublicErrorResponse hides stack trace and SQL internals on unexpected errors", () => {
  const response = toPublicErrorResponse(
    new Error("SQLITE_CORRUPT: internal table path /var/data/secret.db"),
    "req-12345678",
  );

  assert.equal(response.statusCode, 500);
  assert.deepEqual(response.body, {
    error: {
      code: "INTERNAL_ERROR",
      message: "Erro interno do servidor.",
      requestId: "req-12345678",
    },
  });
  const serialized = JSON.stringify(response.body);
  assert.equal(serialized.includes("SQLITE_CORRUPT"), false);
  assert.equal(serialized.includes("stack"), false);
});

test("structured logger redacts sensitive keys recursively", () => {
  const lines: string[] = [];
  const logger = createStructuredLogger((line) => lines.push(line));

  logger.info("auth.checked", {
    requestId: "req-abc",
    authorization: "Bearer super-secret-jwt",
    nested: {
      token: "tok-123",
      password: "my-password",
      organizationId: "org_a",
    },
  });

  assert.equal(lines.length, 1);
  const parsed = JSON.parse(lines[0] ?? "{}") as {
    authorization: string;
    nested: { token: string; password: string; organizationId: string };
  };
  assert.equal(parsed.authorization, "[REDACTED]");
  assert.equal(parsed.nested.token, "[REDACTED]");
  assert.equal(parsed.nested.password, "[REDACTED]");
  assert.equal(parsed.nested.organizationId, "org_a");
});
