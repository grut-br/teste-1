# FULLSTACK CAPABILITY GAP ANALYSIS — Sprint A1.1

**Data:** 2026-12-06  
**Objetivo:** Avaliar como o Agent Framework V2.2 atende projetos independentes do WEB TEMPLATE (SaaS, ERPs, APIs, Dashboards) nos 12 domínios full-stack e definir a menor arquitetura evolutiva sem reconstruir o framework nem quebrar compatibilidade.

---

## 1. Mapeamento dos 12 Domínios Full-Stack (Antes da Sprint A1.1)

| # | Domínio | Cobertura Anterior (V2.2 + A1) | Diagnóstico |
|---|---|---|---|
| 1 | **APIs** | Nenhuma skill nem papel dedicado | **Lacuna crítica:** ausência de padrões para REST/RPC, OpenAPI, versionamento, paginação e contratos de erro |
| 2 | **Backend** | Nenhuma skill; apenas nota para o `manager` usar `Context7` | **Lacuna crítica:** `Context7` fornece sintaxe de APIs, não arquitetura de camadas/casos de uso |
| 3 | **Banco de Dados** | Nenhuma skill | **Lacuna crítica:** ausência de critérios de escolha relacional/migrações/transações/pool |
| 4 | **Modelagem Relacional** | Nenhuma skill | **Lacuna crítica:** sem diretrizes de chaves, índices, integridade referencial, soft-delete ou isolamento por tenant |
| 5 | **Autenticação** | Nenhuma skill | **Lacuna crítica:** sem protocolo para sessões `HttpOnly`/`Secure`/`SameSite`, hashing Argon2/bcrypt ou rotação de tokens |
| 6 | **Autorização e RBAC** | Nenhuma skill | **Lacuna crítica:** ausência de modelo `deny-by-default`, RBAC/ABAC e prevenção de IDOR |
| 7 | **Sessões** | Nenhuma skill | **Lacuna crítica:** expiração, revogação, CSRF e persistência de sessão não cobertas |
| 8 | **Validação Server-Side** | Apenas validação client-side no WEB TEMPLATE (`src/lib/conversion/validation.ts`) | **Lacuna crítica:** servidor não pode confiar no cliente; falta validação estrita de fronteira |
| 9 | **Segurança Aplicada** | Parcial (CSP/headers estáticos e filtro de PII em analytics frontend) | **Lacuna parcial grave:** faltam OWASP backend (SQLi, SSRF, CSRF, rate limit, gestão de segredos, auditoria) |
| 10 | **Integrações** | Apenas WhatsApp URL client-side e MCPs de dev | **Lacuna crítica:** faltam webhooks assinados, idempotência, retries com backoff e timeouts |
| 11 | **Testes Unitários e de Integração** | `node:test` usado pontualmente em T1/A1 + Playwright E2E | **Lacuna parcial:** faltam diretrizes de testes de API/RBAC/banco isolado e testes negativos de segurança |
| 12 | **Observabilidade e Tratamento de Erros** | Nenhuma skill | **Lacuna crítica:** faltam logs estruturados sem PII/segredos, `correlationId`, health checks e erros padronizados |

### Por que `Context7` não substitui especialização técnica
`Context7` responde **"qual a assinatura da biblioteca X na versão Y?"** (ex.: sintaxe do `drizzle-orm` ou `zod`). Ele **não decide**:
- quando usar transação ou chave idempotente;
- como evitar IDOR ou escalonamento de privilégio em endpoints;
- como modelar trilha de auditoria e isolamento multi-tenant em ERP/SaaS;
- quais testes negativos de autorização precisam existir antes do deploy.

---

## 2. Análise de Compatibilidade e Comparativo das Opções (A, B e C)

### Verificação de Compatibilidade Estrutural
- `scripts/validate-agent-framework.mjs` linha 95 impõe invariante estrita: `readdirSync(join(root, ".opencode", "agents")).length === 5`.
- `opencode.jsonc` (`agents`), `.opencode/agents/*.md` e `.agents/roles/*.md` operam espelhados em 5 papéis (`manager`, `frontend-specialist`, `design-specialist`, `seo-specialist`, `qa-specialist`).
- A criação imediata de 3 novos agentes (`backend-specialist`, `architecture-specialist`, `security-specialist`) quebraria a invariante V2.2, aumentaria coordenação/latência e exigiria reescrever todos os comandos e fluxos de delegação.
- Por outro lado, criar 5 skills separadas (`Backend Engineering`, `Database Architecture`, `API Design`, `Auth & Authz`, `Application Security`) geraria **sobreposição alta** (API ↔ Backend ↔ Database; Auth ↔ RBAC ↔ Security) e inflaria o carregamento de contexto.

### Comparativo de Alternativas

| Opção | Descrição | Prós | Contras / Sobreposições | Decisão |
|---|---|---|---|---|
| **A. Apenas evoluir o Manager** | `manager` assume backend/dados/segurança usando `Context7` | Zero novos arquivos | Sem checklist/contrato técnico reutilizável; alta variação entre sessões | Insuficiente isoladamente |
| **B. Criar novos papéis** (`backend-specialist`, `architecture-specialist`, `security-specialist`) | Subagentes dedicados em `.opencode/agents/` | Separação máxima em times grandes | Quebra invariante `=== 5` do framework V2.2; fragmenta `architecture` vs `backend` vs `security`; alto overhead | **Adiar** até necessidade comprovada; manter gatilho documentado |
| **C. Criar 5 skills granulares** | 5 arquivos separados em `.agents/skills/` | Granularidade máxima | Sobreposição entre API/Backend/DB e Auth/Security; mais arquivos para descobrir | Consolidar |
| **A + C Mínima (Escolhida)** | **Evoluir `manager` como coordenador full-stack + criar exatamente 2 skills coesas (`backend-architecture` e `application-security`)** | Preserva os **5 papéis canônicos** e compatibilidade Antigravity/OpenCode; cobre todos os **12 domínios** sem sobreposição; carregamento progressivo econômico | Não há subagente isolado com permissão segregada para backend; dependências de runtime (ORM/DB/Auth) continuam a ser instaladas por projeto | **APROVADA** |

---

## 3. Cobertura Resultante (2 Skills Coesas + Manager)

1. **`.agents/skills/backend-architecture/SKILL.md`** cobre:
   - Arquitetura de aplicação em camadas (domínio, casos de uso, infraestrutura).
   - **API Design:** REST/RPC, OpenAPI/schemas, versionamento, paginação, idempotência e contratos uniformes de erro.
   - **Banco de Dados & Modelagem Relacional:** normalização, chaves, índices, migrações versionadas, transações ACID e isolamento de tenant.
   - **Integrações Externas:** timeouts explícitos, retries com backoff, verificação de assinatura em webhooks e chaves idempotentes.
   - **Testes Server-Side & Observabilidade:** testes unitários/contrato/integração com banco de teste, logs estruturados sem PII, `correlationId` e health checks.
2. **`.agents/skills/application-security/SKILL.md`** cobre:
   - **Autenticação & Sessões:** senhas com Argon2/bcrypt, cookies `HttpOnly; Secure; SameSite`, JWT com expiração curta/rotação e revogação.
   - **Autorização & RBAC/ABAC:** política `deny-by-default`, verificação server-side em toda mutação/leitura sensível e proteção contra IDOR.
   - **Validação Server-Side & OWASP:** validação de borda (ex.: `zod`), queries parametrizadas (anti-SQLi), anti-CSRF/SSRF/XSS, rate limiting, gestão de segredos e trilha de auditoria imutável.
   - **Testes Negativos de Segurança:** casos obrigatórios para 401, 403, escalonamento de privilégio e payload inválido.

---

## 4. Lacunas Residuais Explicitamente Registradas

1. **Ausência de subagente backend dedicado:** Enquanto a invariante de 5 papéis for mantida, o `manager` conduz o desenho e a implementação server-side apoiado por `backend-architecture`, `application-security` e `context7` (e delega UI ao `frontend-specialist` e validação E2E/A11y ao `qa-specialist`).
   - *Gatilho de evolução:* promover um 6º papel (`backend-specialist`) caso projetos SaaS/ERP/API simultâneos exijam isolamento de contexto/permissões próprio (atualizando `ADR-A1.1-001` e `validate-agent-framework.mjs`).
2. **Bibliotecas runtime não instaladas no boilerplate:** `zod`, `prisma`/`drizzle-orm`, provedores de Auth, `vitest` e SDKs de observabilidade **não** estão no `package.json` do WEB TEMPLATE; devem ser listados no `Resource Selection Plan` como *"A instalar no projeto alvo após aprovação"*.
