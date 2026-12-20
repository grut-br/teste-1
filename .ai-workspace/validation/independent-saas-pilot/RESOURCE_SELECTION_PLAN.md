# RESOURCE SELECTION PLAN — SERVICEHUB Independent SaaS Pilot

Documento preenchido conforme o template obrigatório de `AI_RESOURCE_SELECTION_MATRIX.md` e após pre-flight real em `AI_CAPABILITY_REGISTRY.md`.

- **Projeto / Contexto:** Projeto Independente — `SERVICEHUB — Independent SaaS Pilot` (Node.js `v24.11.1` + TypeScript `6.0.3`, isolado em `.ai-workspace/validation/independent-saas-pilot/`, desacoplado do WEB TEMPLATE).
- **Restrições declaradas:** Não instalar dependências externas sem aprovação; não modificar `src/` ou `package.json` do WEB TEMPLATE; não consumir créditos Higgsfield; não exigir Docker/PostgreSQL externo no PoC local (`docker` ausente no PATH); `serena` desabilitada no Windows; `21st` com erro `401`.

---

## 1. Matriz de Seleção de Recursos (12 Categorias Full-Stack)

| Categoria | Classificação | Recurso Real Selecionado | Motivo | Forma de Utilização | Critério de Validação |
|---|---|---|---|---|---|
| Arquitetura de aplicação | Essencial | `init-project.md` + `briefing-strategy` + `backend-architecture` | Separar transporte, aplicação, domínio e persistência sem herdar o boilerplate | Desenho em camadas (`domain`, `application`, `infrastructure`, `http`) antes de codificar | 7 documentos arquiteturais coerentes + zero acoplamento ao WEB TEMPLATE |
| Backend | Essencial | `backend-architecture` + `context7` (`/fastify/fastify`) + **Alvo:** `fastify` (**A instalar no projeto alvo após aprovação**) / **PoC Local:** `node:http` nativo | Construir API multi-tenant com fronteira HTTP clara e portabilidade para Fastify | Handlers HTTP com limite de body, `x-request-id` e invocação exclusiva de casos de uso | Testes de integração HTTP aprovados e typecheck limpo |
| Banco de dados | Essencial | `backend-architecture` + `context7` (`/drizzle-team/drizzle-orm-docs`, `/websites/supabase`) + **Alvo:** PostgreSQL + `drizzle-orm` + `drizzle-kit` (**A instalar após aprovação**) / **PoC Local:** `node:sqlite` (`DatabaseSync`) | Garantir modelo relacional multi-tenant, FKs, índices compostos e transações ACID sem credenciais externas no PoC | DDL `sql/001_init.sql`, `PRAGMA foreign_keys = ON`, queries 100% parametrizadas e transações | Migração limpa + persistência + integridade referencial e isolamento em testes |
| API | Essencial | `backend-architecture` + `context7` (`/websites/zod_dev`) + **Alvo:** `zod` v4 (**A instalar após aprovação**) / **PoC Local:** validadores TS estritos | Exigir contratos explícitos, validação server-side estrita e envelope único de erros | Contrato REST em `API_CONTRACT.md` + rejeição de campos desconhecidos + `{ error: { code, message, details?, requestId } }` | Testes cobrindo `200`, `201`, `400`, `401`, `403`, `404`, `422` e `500` sem stack trace |
| Autenticação e autorização | Essencial | `application-security` + **Alvo:** Supabase Auth / Sessão `HttpOnly` + `argon2` (**A instalar após aprovação**) / **PoC Local:** Bearer token HMAC-SHA256 (`node:crypto`) + resolução de `memberships` no SQLite | Impedir acesso não autenticado, escalação de privilégio e vazamento entre tenants | `deny-by-default`, `timingSafeEqual`, validação de papel autoritativo no DB e filtro por `organization_id` | Testes negativos obrigatórios: `401` sem token/adulterado, `403` papel `viewer`, `404` anti-IDOR cross-tenant |
| Segurança aplicada | Essencial | `application-security` + **Alvo:** `@fastify/helmet` + `@fastify/rate-limit` (**A instalar após aprovação**) / **PoC Local:** headers nativos + queries parametrizadas + segredo efêmero em memória | Proteger contra SQLi, exposição de segredos, payload excessivo e vazamento de stack trace | Headers `X-Content-Type-Options`, `Referrer-Policy`, `Cache-Control: no-store`, limite `64 KiB`, zero segredos hardcoded | Testes negativos (incl. payload `' OR 1=1 --`) e auditoria estática sem segredos |
| Integrações | Desnecessário | N/A nesta fase | O piloto inicial não consome APIs externas, pagamentos ou webhooks | Se incluídas em versões futuras: timeouts, idempotência e verificação de assinatura | Documentado como fora de escopo do PoC |
| Direção de Arte / UI | Recomendado (Planejado) | `frontend-design` + `accessibility-ux` (fallback local sem `21st`) | Piloto atual é API-first + arquitetura completa; UI web entra após aprovação de stack frontend | Quando aprovado: painel operacional semântico WCAG 2.2 AA sem copiar Starter Kits de LP | Documentado como etapa futura em `IMPLEMENTATION_PLAN.md` |
| Animações | Desnecessário | N/A | Sistema B2B operacional de ordens de serviço; foco em API e backend neste piloto | Sem bibliotecas de animação | N/A |
| Testes server-side | Essencial | `node:test` + `node:assert/strict` (nativo Node 24) + `tsc --noEmit`; **Alvo:** `vitest` (**A instalar após aprovação**) | Comprovar regras de domínio, RBAC, validação, persistência e isolamento multi-tenant | Suíte unitária (domínio/validação/logger) + integração HTTP/SQLite ponta a ponta | 100% dos testes unitários e de integração aprovados |
| Testes QA / A11y / Perf / SEO | Desnecessário no PoC API-only | `Playwright` (`1.65.0`) + `axe-core` reservados para quando houver UI | Não há interface web renderizada nesta fundação backend-first; SEO não se aplica a SaaS autenticado | Acionar E2E + `axe-core` quando a fase de frontend for aprovada | N/A na etapa API-only |
| Observabilidade | Essencial | `backend-architecture` + **Alvo:** `pino` (**A instalar após aprovação**) / **PoC Local:** `infrastructure/logger.ts` (JSON `stdout` com redação) + `GET /health` | Rastrear requisições com `requestId` sem expor tokens ou senhas | Logs JSON estruturados + redação recursiva de chaves sensíveis + `GET /health` | `/health` `200 OK` e teste unitário confirmando redação de segredos no logger |

---

## 2. Lacunas e Recursos Explicitamente Excluídos

- **Lacunas do framework registradas:**
  - Não existe subagente especializado `backend-specialist` ou `security-specialist` no framework; a arquitetura backend, modelagem, API, segurança e testes server-side foram conduzidos pelo coordenador com suporte direto das skills `backend-architecture`, `application-security` e validação técnica real no `context7` MCP.
  - Pacotes de produção (`fastify`, `zod`, `drizzle-orm`, `drizzle-kit`, `pg`, `pino`, `vitest`, `@fastify/helmet`, `@fastify/rate-limit`, `argon2`) não estão instalados e ficam explicitamente marcados como **"A instalar no projeto alvo após aprovação"**.
- **Recursos excluídos / indisponíveis:**
  - `serena` MCP: desabilitada (`"disabled": true` em `opencode.jsonc` / Windows WDAC) -> fallback por `Select-String` + `read_file` + `tsc`.
  - `21st` MCP / CLI: indisponível (`401` / não autenticado e MCP desconectado) -> dispensável na fase API-first, fallback UI local documentado para fase web futura.
  - `higgsfield` MCP / CLI: MCP desconectado / CLI bloqueada no sandbox (`Acesso negado`) e sem uso em SaaS operacional -> explicitamente excluído.
  - Starter Kits e scripts do WEB TEMPLATE (`validate:static`, `validate:seo`, `validate:starter-kits`, `build:static`, `src/config/*`): **incompatíveis e proibidos** neste projeto.
