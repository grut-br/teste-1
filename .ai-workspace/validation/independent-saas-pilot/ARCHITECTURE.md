# ARCHITECTURE — SERVICEHUB Independent SaaS Pilot

**Stack Executável no PoC:** Node.js `v24.11.1` + TypeScript `6.0.3` (strict) + `node:http` + `node:sqlite` + `node:crypto` + `node:test` *(zero dependências externas instaladas)*  
**Stack Alvo de Produção (A instalar após aprovação):** Fastify + Zod v4 + Drizzle ORM + PostgreSQL (com suporte opcional a Supabase RLS) + Pino + Vitest  
**Documentação Técnica Validada via `Context7` MCP:** `/drizzle-team/drizzle-orm-docs`, `/websites/zod_dev`, `/fastify/fastify`, `/websites/supabase`

---

## 1. Princípios Arquiteturais

1. **Independência Total do WEB TEMPLATE:** Nenhuma dependência de `next`, React, Static Export (`out/`), `src/config/*`, `StarterKitPage` ou scripts `validate:*` do repositório hospedeiro.
2. **Arquitetura em Camadas com Dependência Unidirecional:**
   `http` -> `application` -> `domain` <- `infrastructure`
   - `domain/`: entidades puras, regras RBAC (`deny-by-default`) e hierarquia `AppError`. Não conhece HTTP nem SQL.
   - `application/`: validação server-side estrita, contexto de autenticação e casos de uso (`ServiceOrderService`). Orquestra regras e exige `organizationId` em todas as chamadas.
   - `infrastructure/`: persistência SQLite parametrizada com transações e logger JSON estruturado com redação de campos sensíveis.
   - `http/`: servidor HTTP, parsing seguro de body (com limite de tamanho), propagação de `x-request-id`, headers defensivos e serialização padronizada de erros.
3. **Isolamento Multi-Tenant Obrigatório:** Toda operação de negócio recebe `AuthContext` verificado no servidor e aplica `organization_id` na cláusula `WHERE` de leitura e escrita. Nunca aceita `organizationId` ou `role` confiáveis diretamente do corpo da requisição.

---

## 2. Estrutura de Diretórios do Piloto

```text
.ai-workspace/validation/independent-saas-pilot/
├── PROJECT_BRIEF.md
├── ARCHITECTURE.md
├── RESOURCE_SELECTION_PLAN.md
├── DATABASE_DESIGN.md
├── SECURITY_PLAN.md
├── API_CONTRACT.md
├── IMPLEMENTATION_PLAN.md
├── README.md
├── package.json                  # Independente, zero deps externas, scripts próprios
├── tsconfig.json                 # NodeNext estrito
├── sql/
│   └── 001_init.sql              # DDL relacional versionada + índices multi-tenant
├── scripts/
│   ├── run-tests.mjs             # Compila TS em tmpdir e executa node --test
│   └── start.mjs                 # Compila TS em tmpdir e sobe servidor HTTP local
├── src/
│   ├── index.ts                  # Bootstrap + validação fail-fast de env
│   ├── domain/
│   │   ├── errors.ts             # Hierarquia AppError + serializer público seguro
│   │   └── service-order.ts      # Entidades, enums e matriz RBAC deny-by-default
│   ├── application/
│   │   ├── auth-context.ts       # Token HMAC-SHA256 + resolução autoritativa de membership
│   │   ├── validation.ts         # Validação estrita (rejeição de campos extras)
│   │   └── service-order-service.ts
│   ├── infrastructure/
│   │   ├── logger.ts             # Logs JSON estruturados com redação
│   │   └── sqlite-repository.ts  # Queries parametrizadas + transações ACID
│   └── http/
│       └── server.ts             # Rotas HTTP, headers defensivos e error handler
└── tests/
    ├── unit/
    │   └── domain-and-validation.test.ts
    └── integration/
        └── service-orders.test.ts
```

---

## 3. Fluxo de Requisição e Tratamento de Erros

```text
Cliente HTTP
  │
  ├─► [HTTP Boundary]
  │     • Gera/propaga x-request-id
  │     • Aplica headers defensivos (nosniff, no-referrer, no-store)
  │     • Valida tamanho de payload (<= 64 KiB) e JSON válido (400)
  │
  ├─► [Auth & Tenant Context]
  │     • Extrai Bearer token HMAC-SHA256 e valida assinatura/expiração (401)
  │     • Consulta tabela memberships no SQLite (user_id + organization_id) (403 se inativo/ausente)
  │
  ├─► [Application Layer]
  │     • Checa permissão RBAC deny-by-default (403)
  │     • Valida payload/query sem permitir campos desconhecidos (422)
  │     • Executa caso de uso com auth.organizationId
  │
  ├─► [Infrastructure Layer]
  │     • Transação BEGIN IMMEDIATE / COMMIT / ROLLBACK
  │     • Queries 100% parametrizadas (?) sempre filtradas por organization_id
  │     • Grava trilha em audit_logs na mesma transação
  │
  └─► [Error Boundary]
        • AppError -> status HTTP semântico + { error: { code, message, details?, requestId } }
        • Erro inesperado -> log interno com stack + resposta pública 500 genérica sem stack
```

---

## 4. Mapeamento PoC Nativo -> Stack Alvo de Produção

A arquitetura em camadas e contratos foi projetada para permitir substituição direta dos adaptadores sem alterar domínio nem casos de uso (decisões validadas via `context7`):

| Camada | Implementação no PoC (Zero Deps) | Alvo de Produção (Após Aprovação) | Validação `Context7` Realizada |
|---|---|---|---|
| HTTP / Transporte | `node:http` nativo | `fastify` com `setErrorHandler` encapsulado e `fastify.inject` | `/fastify/fastify` |
| Validação de Borda | Validadores TS estritos (`application/validation.ts`) | `zod` v4 (`z.strictObject()` + `z.flattenError()`) | `/websites/zod_dev` |
| Persistência Relacional | `node:sqlite` (`DatabaseSync`) + `sql/001_init.sql` | PostgreSQL + `drizzle-orm` / `drizzle-kit` + transações e RLS | `/drizzle-team/drizzle-orm-docs` e `/websites/supabase` |
| Observabilidade | Logger JSON nativo com redação | `pino` com `requestId` e serializers redigidos | `/fastify/fastify` |
| Testes Server-Side | `node:test` + `node:assert/strict` | `vitest` + `fastify.inject` + banco efêmero | Alinhado a `backend-architecture` |

---

## 5. Decisão sobre Isolamento de Compilação no Workspace Hospedeiro

Como o `tsconfig.json` da raiz do repositório hospedeiro inclui `**/*.ts` e o `eslint.config.mjs` executa `eslint .` sobre todo o diretório raiz:
- Todos os imports TypeScript relativos internos do piloto usam extensão `.js` (compatível simultaneamente com `moduleResolution: "bundler"` da raiz e `"NodeNext"` do piloto).
- Os scripts `scripts/run-tests.mjs` e `scripts/start.mjs` compilam o piloto para um diretório temporário fora do repositório (`os.tmpdir()`) usando `tsc`, evitando artefatos `.js` residuais que poluam o `eslint .` da raiz e preservando `npm run typecheck` e `npm run lint` da raiz intactos.
