# PROJECT BRIEF — SERVICEHUB Independent SaaS Pilot

**Projeto:** `SERVICEHUB — Independent SaaS Pilot`  
**Diretório Isolado:** `.ai-workspace/validation/independent-saas-pilot/`  
**Modo de Inicialização:** `/init-project` — Projeto Independente (SaaS Multi-Tenant)  
**Vinculação ao WEB TEMPLATE:** **Nenhuma** (arquitetura, runtime, persistência e testes 100% independentes)

---

## 1. Visão Geral e Problema de Negócio

O **SERVICEHUB** é um SaaS B2B fictício desenvolvido como piloto operacional para pequenas empresas de serviços (assistências técnicas, manutenção predial, climatização, suporte de TI local) gerenciarem **ordens de serviço (OS)** em um modelo **multi-tenant**.

Cada pequena empresa contratante opera como uma **organização independente** (`organization`), garantindo que seus usuários, permissões e ordens de serviço permaneçam estritamente isolados de outras organizações.

---

## 2. Fatos, Requisitos e Escopo

### 2.1 Requisitos Funcionais (RF)
- **RF-01 — Multi-tenancy por Organização:** Suporte a múltiplas organizações independentes (`organizations`), com identificador único de tenant (`organization_id`) em todos os dados operacionais.
- **RF-02 — Vínculo Usuário–Organização e Perfis (RBAC):** Usuários vinculados a organizações via `memberships`, com papel explícito (`owner`, `admin`, `technician`, `viewer`) e matriz de permissões `deny-by-default`.
- **RF-03 — Cadastro e Acompanhamento de Ordens de Serviço:** Criação, listagem com filtros seguros e consulta detalhada de ordens de serviço com prioridade (`low`, `medium`, `high`, `urgent`) e status (`open`, `in_progress`, `completed`, `cancelled`).
- **RF-04 — API REST Principal + Health Check:** Endpoints JSON explícitos para saúde do serviço e operações principais de ordens de serviço.
- **RF-05 — Persistência Relacional com Integridade:** Banco relacional com chaves primárias/estrangeiras, constraints `NOT NULL` / `UNIQUE` / `CHECK`, índices compostos por tenant e trilha de auditoria (`audit_logs`).
- **RF-06 — Validação Server-Side Estrita:** Rejeição de payloads inválidos, campos desconhecidos/extras e tipos incorretos na borda do servidor.
- **RF-07 — Tratamento Padronizado de Erros:** Envelope único `{ error: { code, message, details?, requestId } }` sem vazamento de stack trace ou detalhes internos.

### 2.2 Requisitos Não Funcionais (RNF)
- **RNF-01 — Isolamento Multi-Tenant (Anti-IDOR):** Nenhuma consulta ou mutação por ID pode retornar ou alterar dados de outra organização.
- **RNF-02 — Independência do WEB TEMPLATE:** Proibição absoluta de importar módulos, configurações (`src/config/*`), Starter Kits, Static Export (`out/`) ou validadores estáticos do boilerplate.
- **RNF-03 — Zero Dependências Externas Não Aprovadas no PoC:** Como não houve aprovação para instalar novos pacotes no ambiente de validação, a fundação executável deve operar com TypeScript estrito e módulos nativos do Node.js `v24.11.1`, registrando os pacotes de produção como *"A instalar no projeto alvo após aprovação"*.
- **RNF-04 — Observabilidade Segura:** Logs estruturados em JSON com `requestId`, `organizationId` e latência, sem logar tokens, senhas ou segredos.

---

## 3. Personas e Papéis (RBAC)

| Papel (`role`) | Descrição | Permissões Previstas |
|---|---|---|
| `owner` | Responsável pela empresa cliente | Acesso total na organização (`service_order:create`, `read`, `update_status`, `delete`, gestão de membros) |
| `admin` | Gerente operacional | Gestão de OS e equipe na organização (`service_order:create`, `read`, `update_status`) |
| `technician` | Técnico de campo / atendimento | Abertura e leitura de OS (`service_order:create`, `read`; atualização de status planejada) |
| `viewer` | Perfil somente leitura (financeiro/auditor interno) | Apenas `service_order:read` — bloqueado com `403 Forbidden` ao tentar criar ou alterar OS |

---

## 4. Fronteira Explícita: Escopo do PoC Executável vs Produto Completo

- **Incluído nesta Fundação Mínima Executável (Sprint A2):**
  - Arquitetura em camadas (`domain`, `application`, `infrastructure`, `http`).
  - Banco relacional local (`node:sqlite` + DDL versionada `sql/001_init.sql` + `PRAGMA foreign_keys = ON`).
  - `GET /health`, `POST /api/v1/service-orders`, `GET /api/v1/service-orders`, `GET /api/v1/service-orders/:id`.
  - Validação server-side estrita, RBAC `deny-by-default`, verificação de token HMAC assinado + validação autoritativa de membership no banco, auditoria em transação e tratamento padronizado de erros.
  - Testes unitários, de integração HTTP e negativos de segurança (`401`, `403`, `404` anti-IDOR, `422`, anti-SQLi, `500` sem stack trace).
- **Fora do Escopo do PoC (Planejado para Pós-Aprovação):**
  - Frontend / UI web de atendimento.
  - Endpoints de signup/login completos com Argon2id/scrypt e rotação de refresh token.
  - `PATCH /api/v1/service-orders/:id/status` e convites de membros.
  - Provisionamento de PostgreSQL / Supabase RLS / Docker / CI.

---

## 5. Perguntas Pendentes para Eventual Continuidade Comercial

1. A V1 comercial será entregue em repositório separado (ex.: `../servicehub`) com UI em Next.js Runtime ou React/Vite?
2. Haverá aprovação para instalar `fastify`, `zod`, `drizzle-orm`, `pg`, `vitest` e `pino`, além de provisionar PostgreSQL/Supabase?
3. O login será próprio (sessão `HttpOnly` + `argon2`) ou integrado a provedor gerenciado (ex.: Supabase Auth)?
