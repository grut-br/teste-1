import crypto from "node:crypto";
import { AuthenticationError, AuthorizationError } from "../domain/errors.js";
import type { AuthContext, Role } from "../domain/service-order.js";

export interface VerifiedTokenClaims {
  sub: string;
  orgId: string;
  exp: number;
}

export interface MembershipRecord {
  organizationId: string;
  organizationStatus: string;
  userId: string;
  userActive: boolean;
  membershipActive: boolean;
  role: Role;
}

export interface MembershipLookup {
  findMembership(userId: string, organizationId: string): MembershipRecord | null;
}

const TOKEN_HEADER = { alg: "HS256", typ: "SHBT" } as const;

function base64UrlEncode(input: Buffer | string): string {
  return Buffer.from(input).toString("base64url");
}

function base64UrlDecodeToString(input: string): string {
  return Buffer.from(input, "base64url").toString("utf8");
}

/**
 * Signs a short-lived PoC bearer token with HMAC-SHA256.
 * Never embeds authoritative RBAC permissions: role is always resolved server-side from DB.
 */
export function createSignedAuthToken(
  claims: { sub: string; orgId: string; ttlSeconds?: number },
  secret: string,
  nowMs = Date.now(),
): string {
  if (secret.length < 32) {
    throw new Error("Token secret must have at least 32 characters.");
  }
  const ttl = claims.ttlSeconds ?? 900;
  const payload = {
    sub: claims.sub,
    orgId: claims.orgId,
    exp: Math.floor(nowMs / 1000) + ttl,
  };

  const encodedHeader = base64UrlEncode(JSON.stringify(TOKEN_HEADER));
  const encodedPayload = base64UrlEncode(JSON.stringify(payload));
  const signingInput = `${encodedHeader}.${encodedPayload}`;
  const signature = crypto
    .createHmac("sha256", secret)
    .update(signingInput)
    .digest();

  return `${signingInput}.${base64UrlEncode(signature)}`;
}

export function verifySignedAuthToken(
  token: string,
  secret: string,
  nowMs = Date.now(),
): VerifiedTokenClaims {
  const parts = token.split(".");
  if (parts.length !== 3) {
    throw new AuthenticationError("Formato de token inválido.");
  }

  const encodedHeader = parts[0];
  const encodedPayload = parts[1];
  const encodedSig = parts[2];

  if (!encodedHeader || !encodedPayload || !encodedSig) {
    throw new AuthenticationError("Token incompleto.");
  }

  let parsedHeader: unknown;
  let parsedPayload: unknown;
  try {
    parsedHeader = JSON.parse(base64UrlDecodeToString(encodedHeader));
    parsedPayload = JSON.parse(base64UrlDecodeToString(encodedPayload));
  } catch {
    throw new AuthenticationError("Token malformado.");
  }

  if (
    typeof parsedHeader !== "object" ||
    parsedHeader === null ||
    (parsedHeader as Record<string, unknown>).alg !== "HS256" ||
    (parsedHeader as Record<string, unknown>).typ !== "SHBT"
  ) {
    throw new AuthenticationError("Algoritmo ou tipo de token não suportado.");
  }

  const signingInput = `${encodedHeader}.${encodedPayload}`;
  const expectedSig = crypto
    .createHmac("sha256", secret)
    .update(signingInput)
    .digest();
  const actualSig = Buffer.from(encodedSig, "base64url");

  if (
    actualSig.length !== expectedSig.length ||
    !crypto.timingSafeEqual(actualSig, expectedSig)
  ) {
    throw new AuthenticationError("Assinatura do token inválida.");
  }

  if (typeof parsedPayload !== "object" || parsedPayload === null) {
    throw new AuthenticationError("Claims do token inválidas.");
  }

  const claimsRecord = parsedPayload as Record<string, unknown>;
  const sub = claimsRecord.sub;
  const orgId = claimsRecord.orgId;
  const exp = claimsRecord.exp;

  if (
    typeof sub !== "string" ||
    sub.length === 0 ||
    typeof orgId !== "string" ||
    orgId.length === 0 ||
    typeof exp !== "number" ||
    !Number.isFinite(exp)
  ) {
    throw new AuthenticationError("Claims obrigatórias ausentes no token.");
  }

  const nowSeconds = Math.floor(nowMs / 1000);
  if (exp <= nowSeconds) {
    throw new AuthenticationError("Token expirado.");
  }

  return { sub, orgId, exp };
}

/**
 * Authenticates Bearer header and resolves authoritative tenant membership/role from the database.
 */
export function authenticateRequestContext(
  authorizationHeader: string | undefined,
  tokenSecret: string,
  membershipLookup: MembershipLookup,
): AuthContext {
  if (!authorizationHeader) {
    throw new AuthenticationError("Cabeçalho Authorization ausente.");
  }

  const [scheme, token, ...rest] = authorizationHeader.trim().split(/\s+/);
  if (scheme !== "Bearer" || !token || rest.length > 0) {
    throw new AuthenticationError("Esquema Authorization deve ser Bearer <token>.");
  }

  const claims = verifySignedAuthToken(token, tokenSecret);
  const membership = membershipLookup.findMembership(claims.sub, claims.orgId);

  if (
    !membership ||
    !membership.userActive ||
    !membership.membershipActive ||
    membership.organizationStatus !== "active"
  ) {
    throw new AuthorizationError(
      "Usuário sem vínculo ativo na organização solicitada.",
    );
  }

  return {
    userId: membership.userId,
    organizationId: membership.organizationId,
    role: membership.role,
  };
}
