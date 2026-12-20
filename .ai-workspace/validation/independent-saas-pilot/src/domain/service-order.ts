import { AuthorizationError } from "./errors.js";

export const ROLES = ["owner", "admin", "technician", "viewer"] as const;
export type Role = (typeof ROLES)[number];

export const PERMISSIONS = [
  "service_order:create",
  "service_order:read",
  "service_order:update_status",
  "membership:manage",
] as const;
export type Permission = (typeof PERMISSIONS)[number];

export const SERVICE_ORDER_PRIORITIES = [
  "low",
  "medium",
  "high",
  "urgent",
] as const;
export type ServiceOrderPriority = (typeof SERVICE_ORDER_PRIORITIES)[number];

export const SERVICE_ORDER_STATUSES = [
  "open",
  "in_progress",
  "completed",
  "cancelled",
] as const;
export type ServiceOrderStatus = (typeof SERVICE_ORDER_STATUSES)[number];

export interface AuthContext {
  userId: string;
  organizationId: string;
  role: Role;
}

export interface ServiceOrder {
  id: string;
  organizationId: string;
  orderNumber: number;
  title: string;
  description: string;
  customerName: string;
  priority: ServiceOrderPriority;
  status: ServiceOrderStatus;
  createdByUserId: string;
  createdAt: string;
  updatedAt: string;
}

export interface CreateServiceOrderInput {
  title: string;
  description: string;
  customerName: string;
  priority: ServiceOrderPriority;
}

export interface ListServiceOrdersFilter {
  status?: ServiceOrderStatus;
  limit: number;
}

const ROLE_PERMISSIONS: Record<Role, ReadonlySet<Permission>> = {
  owner: new Set<Permission>([
    "service_order:create",
    "service_order:read",
    "service_order:update_status",
    "membership:manage",
  ]),
  admin: new Set<Permission>([
    "service_order:create",
    "service_order:read",
    "service_order:update_status",
    "membership:manage",
  ]),
  technician: new Set<Permission>([
    "service_order:create",
    "service_order:read",
    "service_order:update_status",
  ]),
  viewer: new Set<Permission>(["service_order:read"]),
};

export function isRole(value: unknown): value is Role {
  return typeof value === "string" && (ROLES as readonly string[]).includes(value);
}

export function hasPermission(role: Role, permission: Permission): boolean {
  return ROLE_PERMISSIONS[role].has(permission);
}

/**
 * Enforces deny-by-default RBAC authorization on server-side use cases.
 */
export function assertPermission(role: Role, permission: Permission): void {
  if (!hasPermission(role, permission)) {
    throw new AuthorizationError(
      `Permissão insuficiente: perfil "${role}" não pode executar "${permission}".`,
    );
  }
}
