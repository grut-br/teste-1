# IMPLEMENTATION PLAN — SERVICEHUB Independent SaaS Pilot

Plano faseado distinguindo claramente a **Fundação Mínima Executável (concluída nesta Sprint A2 sem dependências externas)** da **Evolução para Produção (dependente de aprovação de pacotes e infraestrutura)**.

---

## Marco 1 — Fundação Mínima Executável (Escopo Executado na Sprint A2)

**Objetivo:** Provar funcionamento real de ponta a ponta da arquitetura multi-tenant do SERVICEHUB sem acoplar ao WEB TEMPLATE e sem instalar dependências externas sem aprovação.

1. **Estrutura e Configuração Independente:**
   - Criar `package.json` próprio (`"type": "module"`, scripts `typecheck`, `test`, `start`), `tsconfig.json` (`NodeNext`, `strict: true`) e `README.md`.
2. **Persistência e Migração SQL:**
   - Criar `sql/001_init.sql` (`organizations`, `users`, `memberships`, `service_orders`, `audit_logs`, `PRAGMA foreign_keys = ON`, índices por `organization_id`).
3. **Domínio e Contratos de Erro (`src/domain/`):**
   - `errors.ts`: hierarquia `AppError` + `toPublicErrorResponse` sem vazamento de stack.
   - `service-order.ts`: entidades, enums e matriz RBAC `deny-by-default`.
4. **Aplicação e Segurança (`src/application/`):**
   - `validation.ts`: validação server-side estrita (com rejeição de campos extras).
   - `auth-context.ts`: token HMAC-SHA256 com `timingSafeEqual` + validação autoritativa de `membership` no banco.
   - `service-order-service.ts`: casos de uso de criação, listagem e busca por ID com isolamento de tenant e auditoria.
5. **Infraestrutura e Transporte (`src/infrastructure/`, `src/http/`):**
   - `logger.ts`: logger JSON com redação de campos sensíveis.
   - `sqlite-repository.ts`: queries 100% parametrizadas + transações ACID.
   - `server.ts` + `index.ts`: servidor `node:http` com `/health`, `/api/v1/service-orders*`, headers defensivos e tratamento global de erro.
6. **Validação Nativa (`tests/` + `scripts/run-tests.mjs`):**
   - Compilação em diretório temporário fora da árvore (mantendo `eslint .` da raiz limpo), testes unitários, integração HTTP/SQLite real e testes negativos de segurança (`401`, `403`, `404` anti-IDOR, `422`, SQLi, `500`).

---

## Marco 2 — Migração para Stack Alvo de Produção *(Pendente Aprovação)*

**Pré-requisitos de aprovação:** Aprovar repositório dedicado (ex.: `../servicehub`), instalação de dependências e provisionamento de PostgreSQL.

1. Instalar dependências aprovadas: `fastify`, `@fastify/helmet`, `@fastify/rate-limit`, `zod`, `drizzle-orm`, `drizzle-kit`, `pg`, `pino`, `argon2`, `vitest`.
2. Substituir adaptador `node:http` pelo servidor `Fastify` com `setErrorHandler` tipado e schemas `zod` (`z.strictObject` / `z.flattenError`).
3. Portar `sql/001_init.sql` para schema `drizzle-orm/pg-core` + migrações `drizzle-kit` + políticas RLS no PostgreSQL.
4. Implementar login/signup completo, sessões `HttpOnly` com rotação e endpoint `PATCH /api/v1/service-orders/:id/status`.

---

## Marco 3 — Interface Web e QA Full-Stack *(Pendente Aprovação)*

1. Decidir frontend (Next.js App Router runtime ou React + Vite) e aplicar `frontend-design` + `accessibility-ux`.
2. Implementar painel operacional de ordens de serviço com troca segura de organização e estados claros de autorização.
3. Validar com `Playwright`, `axe-core` WCAG 2.2 AA (`320`–`1440px`) e testes de contrato ponta a ponta.
