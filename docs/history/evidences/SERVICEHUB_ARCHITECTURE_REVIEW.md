# SERVICEHUB ARCHITECTURE REVIEW — Sprint A2

**Projeto Avaliado:** `.ai-workspace/validation/independent-saas-pilot/`  
**Escopo Avaliado:** Fase 2 (7 documentos arquiteturais), Fase 3 (fundação mínima executável em Node.js `v24.11.1` + TypeScript `6.0.3` sem dependências externas) e Fase 4 (validação de segurança aplicada).

---

## 1. Coerência dos Documentos Arquiteturais (Fase 2)

Foram produzidos 7 documentos coesos e rastreáveis entre si dentro de `.ai-workspace/validation/independent-saas-pilot/`:

1. [`PROJECT_BRIEF.md`](../../../.ai-workspace/validation/independent-saas-pilot/PROJECT_BRIEF.md) — define domínio B2B multi-tenant, requisitos funcionais/não funcionais, 4 papéis (`owner`, `admin`, `technician`, `viewer`), fronteira clara PoC vs produto comercial e perguntas pendentes.
2. [`ARCHITECTURE.md`](../../../.ai-workspace/validation/independent-saas-pilot/ARCHITECTURE.md) — detalha a separação unidirecional em camadas (`http -> application -> domain <- infrastructure`), fluxo de erro e mapeamento 1:1 do PoC nativo para a stack alvo (`Fastify`, `Zod v4`, `Drizzle ORM`, `PostgreSQL`/`Supabase RLS`, `Pino`, `Vitest`), com validação real no `Context7` MCP.
3. [`RESOURCE_SELECTION_PLAN.md`](../../../.ai-workspace/validation/independent-saas-pilot/RESOURCE_SELECTION_PLAN.md) — segue as 12 categorias da `AI_RESOURCE_SELECTION_MATRIX.md`, distinguindo pacotes a instalar após aprovação vs recursos nativos locais e registrando lacunas e exclusões.
4. [`DATABASE_DESIGN.md`](../../../.ai-workspace/validation/independent-saas-pilot/DATABASE_DESIGN.md) — especifica `organizations`, `users`, `memberships` (N:N com `UNIQUE(organization_id, user_id)`), `service_orders` (`UNIQUE(organization_id, order_number)`), `audit_logs`, índices compostos iniciados por `organization_id` e transações ACID.
5. [`SECURITY_PLAN.md`](../../../.ai-workspace/validation/independent-saas-pilot/SECURITY_PLAN.md) — detalha `deny-by-default`, HMAC-SHA256 com resolução autoritativa de membership no banco, anti-IDOR, validação estrita na borda, headers defensivos e matriz honesta de controles.
6. [`API_CONTRACT.md`](../../../.ai-workspace/validation/independent-saas-pilot/API_CONTRACT.md) — define `GET /health`, `POST /api/v1/service-orders`, `GET /api/v1/service-orders`, `GET /api/v1/service-orders/:id`, envelope único de erros `{ error: { code, message, details?, requestId } }`, códigos HTTP e rotas planejadas.
7. [`IMPLEMENTATION_PLAN.md`](../../../.ai-workspace/validation/independent-saas-pilot/IMPLEMENTATION_PLAN.md) — separa o Marco 1 (executado na Sprint A2) dos Marcos 2 e 3 (pós-aprovação de dependências/infraestrutura).

---

## 2. Avaliação da Arquitetura Implementada (Fase 3)

### 2.1 Camadas e Separação de Responsabilidades
- **`src/domain/` (`errors.ts`, `service-order.ts`):** zero dependência de `node:http` ou `node:sqlite`. Implementa hierarquia tipada `AppError` (`400`, `401`, `403`, `404`, `409`, `413`, `422`), `toPublicErrorResponse` (impedindo vazamento de `stack` ou mensagens internas) e matriz RBAC `deny-by-default`.
- **`src/application/` (`validation.ts`, `auth-context.ts`, `service-order-service.ts`):** valida payloads e queries na borda com whitelist de chaves (bloqueando mass assignment como `organizationId` e `status`), verifica tokens HMAC-SHA256 com `crypto.timingSafeEqual`, consulta a tabela `memberships` no banco para resolver papel/vínculo ativo no tenant e orquestra os casos de uso via interface `ServiceOrderRepository`.
- **`src/infrastructure/` (`logger.ts`, `sqlite-repository.ts`):** logger estruturado JSON com redação recursiva (`authorization`, `token`, `secret`, `password`, `passwordHash`, `cookie`, `apiKey`) e repositório SQLite sobre `node:sqlite` (`DatabaseSync`) executando `sql/001_init.sql`, `PRAGMA foreign_keys = ON`, transações `BEGIN IMMEDIATE / COMMIT / ROLLBACK` e 100% de queries parametrizadas `?`.
- **`src/http/` (`server.ts`) e `src/index.ts`:** fronteira HTTP com limite de payload (`64 KiB`), validação de JSON malformado (`400`), propagação segura de `x-request-id`, headers defensivos e proteção `fail-fast` exigindo `SERVICEHUB_TOKEN_SECRET` (>= 32 chars) quando `NODE_ENV=production`.

### 2.2 Verificações Técnicas Executadas na Fase 3 e 4
- **Typecheck isolado do piloto:** `npx --no-install tsc -p .ai-workspace/validation/independent-saas-pilot/tsconfig.json --noEmit` -> **exit code 0** *(exigiu adicionar `"types": ["node"]` no `tsconfig.json` devido ao comportamento estrito do TypeScript `6.0.3`)*.
- **Suíte nativa (`node .ai-workspace/validation/independent-saas-pilot/scripts/run-tests.mjs`):**
  - Em execução sandbox: **6/6 testes unitários aprovados**, enquanto os **5 testes de integração HTTP falharam por `connect EACCES 127.0.0.1:<port>`** (bloqueio de loopback no Windows sandbox).
  - Reexecutado fora do sandbox (`BypassSandbox: true`, mesmo comando): **11/11 testes aprovados** (`6` unitários + `5` integração HTTP/SQLite ponta a ponta, `0` falhas, `0` pulados).

---

## 3. Revisão de Segurança Aplicada (Fase 4)

A tabela abaixo separa com precisão o que foi **implementado e verificado em teste**, o que está **apenas planejado** e o que **não foi testado**:

| Controle | Estado na Sprint A2 | Como Foi Verificado (Evidência Observada) |
|---|---|---|
| Rejeição `401` para ausência de `Authorization`, token adulterado e token expirado | **Implementado e Testado** | Teste de integração HTTP (`rejects unauthenticated, tampered and expired tokens with 401`) |
| Assinatura HMAC-SHA256 (`timingSafeEqual`) + segredo não hardcoded | **Implementado e Testado** | `auth-context.ts` + `index.ts` (exige env secret em `NODE_ENV=production`) + testes de integração |
| Resolução autoritativa de `membership` e status da organização no banco | **Implementado e Testado** | Usuário da `org_alpha` tentando usar token com `orgId: "org_beta"` recebe `403 FORBIDDEN` |
| RBAC `deny-by-default` (`viewer` bloqueado em criação -> `403`) | **Implementado e Testado** | Teste unitário + teste de integração HTTP (`viewer` POST `/api/v1/service-orders` -> `403`) |
| Isolamento multi-tenant (`WHERE organization_id = ?`) e proteção anti-IDOR (`404`) | **Implementado e Testado** | `org_beta` tentando `GET /api/v1/service-orders/:id` de `org_alpha` recebe `404`; listagem da `org_beta` retorna `0` itens |
| Validação server-side estrita (rejeição de campos desconhecidos / mass assignment -> `422`) | **Implementado e Testado** | Testes unitário e de integração HTTP enviando `organizationId` e `status` no POST -> `422` |
| Queries parametrizadas `?` + teste com string SQLi (`' OR 1=1 --`) | **Implementado e Testado** | Payload armazenado literalmente em `customerName` via SQLite preparado, sem alteração de comportamento |
| Transação ACID entre `service_orders` e `audit_logs` | **Implementado e Testado** | Criação `201` gera 1 entrada correspondente em `audit_logs` na mesma transação `BEGIN IMMEDIATE ... COMMIT` |
| Envelope de erro `500` sem vazamento de stack trace ou detalhes SQL | **Implementado e Testado** | Teste unitário (`SQLITE_CORRUPT`) + integração HTTP com repositório simulando `SQLITE_BUSY` -> `500` genérico |
| Logger JSON com redação de `authorization`, `token`, `secret`, `password` | **Implementado e Testado** | Teste unitário inspecionando JSON serializado emitido pelo logger |
| Headers defensivos (`X-Content-Type-Options`, `Referrer-Policy`, `Cache-Control`) | **Implementado e Testado** | Verificado nos headers de resposta do `GET /health` |
| Fluxo de Login/Signup (Argon2id/scrypt) e cookies `HttpOnly`/`Secure`/`SameSite` | **Planejado (Não implementado)** | Documentado em `SECURITY_PLAN.md` e `IMPLEMENTATION_PLAN.md` (aguarda aprovação) |
| Rate limiting (`@fastify/rate-limit`), rotação/revogação de sessões e `PATCH .../status` | **Planejado (Não implementado)** | Documentado em `API_CONTRACT.md` e `SECURITY_PLAN.md` |
| PostgreSQL Row-Level Security (RLS) e migrações `drizzle-kit` | **Planejado (Não implementado)** | Padrões validados no `Context7`, aguardando PostgreSQL e aprovação de deps |
| Testes de carga/DDoS, SAST/DAST externo e UI/CSRF/CSP de frontend | **Não testado** | Fora do escopo do piloto backend-only da Sprint A2 |

---

## 4. Veredito Arquitetural do Piloto

A arquitetura produzida para o `SERVICEHUB` demonstra que as skills `backend-architecture` e `application-security` combinadas com `context7` MCP são suficientes para estruturar um backend multi-tenant limpo, testável, seguro no escopo implementado e 100% desacoplado do WEB TEMPLATE, mesmo sob restrição estrita de zero dependências externas no PoC.
