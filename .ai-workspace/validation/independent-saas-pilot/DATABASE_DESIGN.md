# DATABASE DESIGN — SERVICEHUB Independent SaaS Pilot

**Banco no PoC Executável:** SQLite via `node:sqlite` (`DatabaseSync`, `PRAGMA foreign_keys = ON`)  
**Banco Alvo de Produção:** PostgreSQL 16+ gerenciado via **Drizzle ORM** (`drizzle-orm` / `drizzle-kit`) e Row-Level Security (RLS) opcional em Supabase/Postgres  
**Migração Inicial Versionada:** [`sql/001_init.sql`](./sql/001_init.sql)

---

## 1. Modelo Entidade-Relacionamento (Multi-Tenant)

```text
organizations (1) ──────< memberships (N) >────── (1) users
      │                                                 │
      ├───────────────< service_orders (N) ─────────────┘ (created_by_user_id)
      │
      └───────────────< audit_logs (N) ─────────────────┘ (actor_user_id)
```

O relacionamento entre `users` e `organizations` é **N:N via `memberships`**, permitindo que um mesmo usuário participe de diferentes organizações com papéis distintos em cada uma, evitando refatorações estruturais futuras.

---

## 2. Tabelas, Constraints e Índices

### 2.1 `organizations`
| Coluna | Tipo (SQLite / PG Alvo) | Constraints | Descrição |
|---|---|---|---|
| `id` | `TEXT` / `UUID` | `PRIMARY KEY NOT NULL` | Identificador do tenant |
| `name` | `TEXT` / `VARCHAR(120)` | `NOT NULL` | Nome da empresa cliente |
| `slug` | `TEXT` / `VARCHAR(80)` | `NOT NULL UNIQUE` | Identificador amigável único |
| `status` | `TEXT` / `TEXT` | `NOT NULL CHECK (status IN ('active', 'suspended'))` | Estado operacional da conta |
| `created_at` | `TEXT` / `TIMESTAMPTZ` | `NOT NULL` | Timestamp ISO-8601 UTC |

### 2.2 `users`
| Coluna | Tipo | Constraints | Descrição |
|---|---|---|---|
| `id` | `TEXT` / `UUID` | `PRIMARY KEY NOT NULL` | Identificador global do usuário |
| `email` | `TEXT` / `VARCHAR(254)` | `NOT NULL UNIQUE` | E-mail normalizado em minúsculas |
| `full_name` | `TEXT` / `VARCHAR(120)` | `NOT NULL` | Nome de exibição |
| `password_hash` | `TEXT` / `TEXT` | `NOT NULL` | Hash adaptativo (Argon2id/scrypt no fluxo de login completo; marcador não-login no seed do PoC) |
| `is_active` | `INTEGER` / `BOOLEAN` | `NOT NULL CHECK (is_active IN (0, 1))` | Permite desativação sem perder histórico |
| `created_at` | `TEXT` / `TIMESTAMPTZ` | `NOT NULL` | Timestamp ISO-8601 UTC |

### 2.3 `memberships`
| Coluna | Tipo | Constraints | Descrição |
|---|---|---|---|
| `id` | `TEXT` / `UUID` | `PRIMARY KEY NOT NULL` | Identificador do vínculo |
| `organization_id` | `TEXT` / `UUID` | `NOT NULL REFERENCES organizations(id) ON DELETE CASCADE` | Tenant |
| `user_id` | `TEXT` / `UUID` | `NOT NULL REFERENCES users(id) ON DELETE CASCADE` | Usuário |
| `role` | `TEXT` / `TEXT` | `NOT NULL CHECK (role IN ('owner', 'admin', 'technician', 'viewer'))` | Papel autoritativo no tenant |
| `is_active` | `INTEGER` / `BOOLEAN` | `NOT NULL DEFAULT 1 CHECK (is_active IN (0, 1))` | Status do vínculo |
| `created_at` | `TEXT` / `TIMESTAMPTZ` | `NOT NULL` | Timestamp ISO-8601 UTC |

- **Constraint composta:** `UNIQUE (organization_id, user_id)` — impede duplicidade de vínculo do mesmo usuário na mesma organização.
- **Índices:** `idx_memberships_user_org ON memberships(user_id, organization_id)` e `idx_memberships_org ON memberships(organization_id)` *(alinhado às recomendações de índices em tabelas de junção consultadas no `Context7` para `drizzle-orm` e RLS `supabase`)*.

### 2.4 `service_orders`
| Coluna | Tipo | Constraints | Descrição |
|---|---|---|---|
| `id` | `TEXT` / `UUID` | `PRIMARY KEY NOT NULL` | Identificador único da OS |
| `organization_id` | `TEXT` / `UUID` | `NOT NULL REFERENCES organizations(id) ON DELETE CASCADE` | Chave obrigatória de isolamento multi-tenant |
| `order_number` | `INTEGER` / `INTEGER` | `NOT NULL` | Número sequencial por organização |
| `title` | `TEXT` / `VARCHAR(140)` | `NOT NULL` | Título resumido da OS |
| `description` | `TEXT` / `TEXT` | `NOT NULL` | Descrição técnica |
| `customer_name` | `TEXT` / `VARCHAR(120)` | `NOT NULL` | Cliente final atendido |
| `priority` | `TEXT` / `TEXT` | `NOT NULL CHECK (priority IN ('low', 'medium', 'high', 'urgent'))` | Prioridade |
| `status` | `TEXT` / `TEXT` | `NOT NULL CHECK (status IN ('open', 'in_progress', 'completed', 'cancelled'))` | Estado no ciclo de vida |
| `created_by_user_id` | `TEXT` / `UUID` | `NOT NULL REFERENCES users(id) ON DELETE RESTRICT` | Autor da abertura |
| `created_at` | `TEXT` / `TIMESTAMPTZ` | `NOT NULL` | Timestamp ISO-8601 UTC |
| `updated_at` | `TEXT` / `TIMESTAMPTZ` | `NOT NULL` | Timestamp ISO-8601 UTC |

- **Constraint composta:** `UNIQUE (organization_id, order_number)` — numeração sequencial independente por empresa.
- **Índices compostos iniciados por `organization_id`:**
  - `idx_service_orders_org_created ON service_orders(organization_id, created_at DESC)` (listagem paginada padrão).
  - `idx_service_orders_org_status ON service_orders(organization_id, status, created_at DESC)` (listagem filtrada por status).

### 2.5 `audit_logs`
| Coluna | Tipo | Constraints | Descrição |
|---|---|---|---|
| `id` | `TEXT` / `UUID` | `PRIMARY KEY NOT NULL` | Identificador do evento |
| `organization_id` | `TEXT` / `UUID` | `NOT NULL REFERENCES organizations(id) ON DELETE CASCADE` | Tenant |
| `actor_user_id` | `TEXT` / `UUID` | `NOT NULL REFERENCES users(id) ON DELETE RESTRICT` | Usuário responsável |
| `action` | `TEXT` / `VARCHAR(80)` | `NOT NULL` | Ex.: `service_order.created` |
| `resource_type` | `TEXT` / `VARCHAR(60)` | `NOT NULL` | Ex.: `service_order` |
| `resource_id` | `TEXT` / `TEXT` | `NOT NULL` | ID do recurso afetado |
| `metadata_json` | `TEXT` / `JSONB` | `NOT NULL` | Metadados sanitizados (sem PII/segredos) |
| `created_at` | `TEXT` / `TIMESTAMPTZ` | `NOT NULL` | Timestamp ISO-8601 UTC |

- **Índice:** `idx_audit_logs_org_created ON audit_logs(organization_id, created_at DESC)`.

---

## 3. Transações, Migrações e Estratégia de Produção

1. **Transações ACID:** A criação de uma OS (`service_orders`) e seu registro correspondente em `audit_logs` ocorrem **na mesma transação SQL** (`BEGIN IMMEDIATE ... COMMIT` com `ROLLBACK` automático em falha).
2. **Queries 100% Parametrizadas:** Nenhuma query usa interpolação de strings; todos os valores de usuário passam por placeholders `?` (SQLite) / `$1` (PostgreSQL).
3. **Migração para Produção (PostgreSQL + Drizzle ORM + RLS):**
   - Ao aprovar PostgreSQL, a mesma estrutura será declarada em `drizzle/schema.ts` usando `pgTable`, `foreignKey` e índices compostos validados no `Context7` (`/drizzle-team/drizzle-orm-docs`).
   - Políticas PostgreSQL RLS devem filtrar `organization_id IN (SELECT organization_id FROM memberships WHERE user_id = (select auth.uid()) AND is_active = true)` e indexar `organization_id` e `(user_id, organization_id)` conforme guia de performance do `Context7` (`/websites/supabase`).
