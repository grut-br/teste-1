import crypto from "node:crypto";
import fs from "node:fs";
import path from "node:path";
import { DatabaseSync } from "node:sqlite";
import type {
  MembershipLookup,
  MembershipRecord,
} from "../application/auth-context.js";
import type { ServiceOrderRepository } from "../application/service-order-service.js";
import {
  isRole,
  type CreateServiceOrderInput,
  type ListServiceOrdersFilter,
  type Role,
  type ServiceOrder,
  type ServiceOrderPriority,
  type ServiceOrderStatus,
} from "../domain/service-order.js";

interface RawServiceOrderRow {
  id: string;
  organization_id: string;
  order_number: number;
  title: string;
  description: string;
  customer_name: string;
  priority: string;
  status: string;
  created_by_user_id: string;
  created_at: string;
  updated_at: string;
}

interface RawMembershipRow {
  organization_id: string;
  organization_status: string;
  user_id: string;
  user_active: number;
  membership_active: number;
  role: string;
}

export interface AuditLogRecord {
  id: string;
  organizationId: string;
  actorUserId: string;
  action: string;
  resourceType: string;
  resourceId: string;
  metadataJson: string;
  createdAt: string;
}

function defaultSchemaSqlPath(): string {
  return path.resolve(import.meta.dirname, "../../sql/001_init.sql");
}

function mapServiceOrderRow(row: RawServiceOrderRow): ServiceOrder {
  return {
    id: String(row.id),
    organizationId: String(row.organization_id),
    orderNumber: Number(row.order_number),
    title: String(row.title),
    description: String(row.description),
    customerName: String(row.customer_name),
    priority: String(row.priority) as ServiceOrderPriority,
    status: String(row.status) as ServiceOrderStatus,
    createdByUserId: String(row.created_by_user_id),
    createdAt: String(row.created_at),
    updatedAt: String(row.updated_at),
  };
}

export class SqliteServiceHubRepository
  implements ServiceOrderRepository, MembershipLookup
{
  private readonly db: DatabaseSync;

  constructor(dbPath = ":memory:", schemaSqlPath = defaultSchemaSqlPath()) {
    this.db = new DatabaseSync(dbPath);
    this.db.exec("PRAGMA foreign_keys = ON;");
    const schemaSql = fs.readFileSync(schemaSqlPath, "utf8");
    this.db.exec(schemaSql);
  }

  public close(): void {
    this.db.close();
  }

  public seedTenantMember(params: {
    organizationId: string;
    organizationName: string;
    organizationSlug: string;
    organizationStatus?: "active" | "suspended";
    userId: string;
    userEmail: string;
    userFullName: string;
    userActive?: boolean;
    role: Role;
    membershipActive?: boolean;
  }): void {
    const now = new Date().toISOString();
    const orgStatus = params.organizationStatus ?? "active";
    const userActive = params.userActive ?? true ? 1 : 0;
    const membershipActive = params.membershipActive ?? true ? 1 : 0;
    const membershipId = `mem_${crypto.randomUUID()}`;

    this.db.exec("BEGIN IMMEDIATE;");
    try {
      this.db
        .prepare(
          `INSERT OR IGNORE INTO organizations (id, name, slug, status, created_at)
           VALUES (?, ?, ?, ?, ?)`,
        )
        .run(
          params.organizationId,
          params.organizationName,
          params.organizationSlug,
          orgStatus,
          now,
        );

      this.db
        .prepare(
          `INSERT OR IGNORE INTO users (id, email, full_name, password_hash, is_active, created_at)
           VALUES (?, ?, ?, ?, ?, ?)`,
        )
        .run(
          params.userId,
          params.userEmail.toLowerCase(),
          params.userFullName,
          "non-login-seed-placeholder",
          userActive,
          now,
        );

      this.db
        .prepare(
          `INSERT OR REPLACE INTO memberships (id, organization_id, user_id, role, is_active, created_at)
           VALUES (?, ?, ?, ?, ?, ?)`,
        )
        .run(
          membershipId,
          params.organizationId,
          params.userId,
          params.role,
          membershipActive,
          now,
        );

      this.db.exec("COMMIT;");
    } catch (error) {
      this.db.exec("ROLLBACK;");
      throw error;
    }
  }

  public findMembership(
    userId: string,
    organizationId: string,
  ): MembershipRecord | null {
    const row = this.db
      .prepare(
        `SELECT
           m.organization_id,
           o.status AS organization_status,
           m.user_id,
           u.is_active AS user_active,
           m.is_active AS membership_active,
           m.role
         FROM memberships m
         INNER JOIN organizations o ON o.id = m.organization_id
         INNER JOIN users u ON u.id = m.user_id
         WHERE m.user_id = ? AND m.organization_id = ?
         LIMIT 1`,
      )
      .get(userId, organizationId) as RawMembershipRow | undefined;

    if (!row || !isRole(row.role)) {
      return null;
    }

    return {
      organizationId: String(row.organization_id),
      organizationStatus: String(row.organization_status),
      userId: String(row.user_id),
      userActive: Number(row.user_active) === 1,
      membershipActive: Number(row.membership_active) === 1,
      role: row.role,
    };
  }

  public createWithAudit(params: {
    organizationId: string;
    createdByUserId: string;
    input: CreateServiceOrderInput;
  }): ServiceOrder {
    const now = new Date().toISOString();
    const orderId = `so_${crypto.randomUUID()}`;
    const auditId = `aud_${crypto.randomUUID()}`;

    this.db.exec("BEGIN IMMEDIATE;");
    try {
      const nextRow = this.db
        .prepare(
          `SELECT COALESCE(MAX(order_number), 0) + 1 AS next_number
           FROM service_orders
           WHERE organization_id = ?`,
        )
        .get(params.organizationId) as { next_number: number } | undefined;

      const orderNumber = Number(nextRow?.next_number ?? 1);

      this.db
        .prepare(
          `INSERT INTO service_orders (
             id,
             organization_id,
             order_number,
             title,
             description,
             customer_name,
             priority,
             status,
             created_by_user_id,
             created_at,
             updated_at
           ) VALUES (?, ?, ?, ?, ?, ?, ?, ?, ?, ?, ?)`,
        )
        .run(
          orderId,
          params.organizationId,
          orderNumber,
          params.input.title,
          params.input.description,
          params.input.customerName,
          params.input.priority,
          "open",
          params.createdByUserId,
          now,
          now,
        );

      this.db
        .prepare(
          `INSERT INTO audit_logs (
             id,
             organization_id,
             actor_user_id,
             action,
             resource_type,
             resource_id,
             metadata_json,
             created_at
           ) VALUES (?, ?, ?, ?, ?, ?, ?, ?)`,
        )
        .run(
          auditId,
          params.organizationId,
          params.createdByUserId,
          "service_order.created",
          "service_order",
          orderId,
          JSON.stringify({
            orderNumber,
            priority: params.input.priority,
            status: "open",
          }),
          now,
        );

      const created = this.db
        .prepare(
          `SELECT
             id,
             organization_id,
             order_number,
             title,
             description,
             customer_name,
             priority,
             status,
             created_by_user_id,
             created_at,
             updated_at
           FROM service_orders
           WHERE id = ? AND organization_id = ?
           LIMIT 1`,
        )
        .get(orderId, params.organizationId) as RawServiceOrderRow | undefined;

      if (!created) {
        throw new Error("Created service order could not be loaded.");
      }

      this.db.exec("COMMIT;");
      return mapServiceOrderRow(created);
    } catch (error) {
      this.db.exec("ROLLBACK;");
      throw error;
    }
  }

  public listByOrganization(
    organizationId: string,
    filter: ListServiceOrdersFilter,
  ): ServiceOrder[] {
    if (filter.status !== undefined) {
      const rows = this.db
        .prepare(
          `SELECT
             id,
             organization_id,
             order_number,
             title,
             description,
             customer_name,
             priority,
             status,
             created_by_user_id,
             created_at,
             updated_at
           FROM service_orders
           WHERE organization_id = ? AND status = ?
           ORDER BY created_at DESC, order_number DESC
           LIMIT ?`,
        )
        .all(
          organizationId,
          filter.status,
          filter.limit,
        ) as unknown as RawServiceOrderRow[];

      return rows.map(mapServiceOrderRow);
    }

    const rows = this.db
      .prepare(
        `SELECT
           id,
           organization_id,
           order_number,
           title,
           description,
           customer_name,
           priority,
           status,
           created_by_user_id,
           created_at,
           updated_at
         FROM service_orders
         WHERE organization_id = ?
         ORDER BY created_at DESC, order_number DESC
         LIMIT ?`,
      )
      .all(organizationId, filter.limit) as unknown as RawServiceOrderRow[];

    return rows.map(mapServiceOrderRow);
  }

  public findByIdAndOrganization(
    serviceOrderId: string,
    organizationId: string,
  ): ServiceOrder | null {
    const row = this.db
      .prepare(
        `SELECT
           id,
           organization_id,
           order_number,
           title,
           description,
           customer_name,
           priority,
           status,
           created_by_user_id,
           created_at,
           updated_at
         FROM service_orders
         WHERE id = ? AND organization_id = ?
         LIMIT 1`,
      )
      .get(serviceOrderId, organizationId) as RawServiceOrderRow | undefined;

    return row ? mapServiceOrderRow(row) : null;
  }

  public listAuditLogsByOrganization(organizationId: string): AuditLogRecord[] {
    const rows = this.db
      .prepare(
        `SELECT
           id,
           organization_id,
           actor_user_id,
           action,
           resource_type,
           resource_id,
           metadata_json,
           created_at
         FROM audit_logs
         WHERE organization_id = ?
         ORDER BY created_at DESC`,
      )
      .all(organizationId) as unknown as Array<{
      id: string;
      organization_id: string;
      actor_user_id: string;
      action: string;
      resource_type: string;
      resource_id: string;
      metadata_json: string;
      created_at: string;
    }>;

    return rows.map((row) => ({
      id: String(row.id),
      organizationId: String(row.organization_id),
      actorUserId: String(row.actor_user_id),
      action: String(row.action),
      resourceType: String(row.resource_type),
      resourceId: String(row.resource_id),
      metadataJson: String(row.metadata_json),
      createdAt: String(row.created_at),
    }));
  }
}
