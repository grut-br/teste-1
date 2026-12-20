# AI RESOURCE SELECTION MATRIX — Seleção Contextual do Arsenal

Esta matriz orienta o `manager` e os especialistas na escolha **econômica, justificada, agnóstica e livre de redundâncias** dos recursos catalogados em [`AI_CAPABILITY_REGISTRY.md`](./AI_CAPABILITY_REGISTRY.md).

> **Princípio Agnóstico:** a Matrix orienta a escolha por **capacidade e contexto**, sem impor stack específica (Next.js, React ou HTML/CSS/JS), estrutura `src/`, `package.json` ou scripts exclusivos de um boilerplate a projetos independentes. Comandos `validate:*` do WEB TEMPLATE aplicam-se somente quando o projeto pertencer a esse ambiente.

---

## 1. Matriz por Tipo de Projeto

Legenda:
- **Essencial:** obrigatório selecionar e validar.
- **Recomendado:** incluir quando o escopo comportar.
- **Opcional:** incluir apenas mediante pedido/necessidade comprovada.
- **Desnecessário:** **não** carregar nem instalar (evita desperdício de tokens e bundle).
- **Indisponível (Fallback):** recurso offline/bloqueado no ambiente — acionar alternativa registrada.

| Tipo de Projeto | Base Arquitetural | Design & Mídia | Backend, Dados & Segurança | Bibliotecas & UI | QA, SEO & Observabilidade |
|---|---|---|---|---|---|
| **Landing Page Premium** | WEB TEMPLATE (se estática/LP padrão) ou projeto próprio | **Essencial:** `frontend-design`, `design-refinement`, `copywriting`, `new-landing-page.md` (7 fases). **Opcional (c/ aprovação):** `higgsfield` CLI. **Indisponível:** `21st` CLI/MCP (fallback local) | **Desnecessário:** `backend-architecture`, `application-security`, DB/Auth | **Essencial:** Tokens locais + CSS nativo. **Recomendado (se escopo exigir):** `gsap` OU `motion` (`motion-design` + `context7`, 1 só). **Desnecessário:** `gsap` + `motion` + `rive` juntos | **Essencial:** `Playwright` (`320`–`1440px`), `axe-core`, `lhci`, `seo-engineering`, `performance-engineering` |
| **Landing Page Leve (Static / PHP)** | Arquitetura estática própria (`HTML/CSS/JS`, PHP ou Static Export quando no boilerplate) | **Essencial:** `briefing-strategy`, `copywriting`, `frontend-design`, `design-refinement`. **Desnecessário:** `higgsfield-video*`, `21st-video` | **Desnecessário:** `backend-architecture`, `application-security`, backend Node/DB *(salvo form backend explícito)* | **Essencial:** CSS nativo + HTML semântico (`frontend-implementation` opcional; não carregar Next.js em HTML puro). **Proibido pela restrição:** `gsap`, `motion`, `rive`, SDKs pesados | **Por capacidade detectada:** build disponível (se houver), testes disponíveis, inspeção visual (`320`–`1440px`), auditoria A11y (`axe-core` + manual), auditoria de SEO e performance (usar `validate:static`/`seo`/`security` **apenas** quando no WEB TEMPLATE) |
| **Site Institucional** | WEB TEMPLATE (`institutional` / `clinic` / `professional` / `local-business`) ou Next.js próprio | **Essencial:** `briefing-strategy`, `copywriting`, `frontend-design`, `design-refinement`. **Opcional:** `higgsfield` CLI (autorizado) | **Desnecessário** (salvo integração aprovada): `backend-architecture`, DB | **Essencial:** CSS nativo + componentes semânticos. **Opcional:** `motion` leve se justificado | **Essencial:** `seo-engineering` (Schema.org local), `accessibility-ux`, `Playwright`, `axe-core`, `lhci` |
| **SaaS Independente** | **Arquitetura própria** (`init-project.md`; **proibido** acoplar ao WEB TEMPLATE) | **Recomendado:** `briefing-strategy`, `frontend-design`, `accessibility-ux`. **Desnecessário:** `higgsfield-faceless-video`, `higgsfield-websites` | **Essencial:** `backend-architecture`, `application-security` (Auth, sessões, RBAC, multi-tenancy, validação server-side, OWASP), **`context7`** para stack escolhida *(lacuna: sem subagente backend dedicado — conduzido pelo `manager`)* | **Recomendado (a instalar no projeto alvo):** ORM/PostgreSQL, Auth, `zod`, UI local. **Opcional:** `motion` leve. **Desnecessário:** Starter Kits de LP do boilerplate | **Essencial:** `Playwright` (auth/RBAC/CRUD), `axe-core`, testes server-side (`node:test`/`vitest` a configurar), observabilidade (logs estruturados/health) |
| **ERP / Painel Administrativo** | **Arquitetura própria** (`init-project.md`) | **Essencial:** `accessibility-ux`, `design-refinement` (densidade/tabelas/formulários complexos). **Desnecessário:** `copywriting` persuasivo, `gsap` parallax, `higgsfield` | **Essencial:** `backend-architecture` (modelagem relacional, transações ACID, auditoria), `application-security` (RBAC granular, trilha de auditoria, validação estrita), **`context7`** | **Recomendado (a instalar no projeto alvo):** `zod`, tabelas/formulários complexos, ORM/migrações, gráficos se exigidos. **Desnecessário:** `StarterKitPage`, animações decorativas | **Essencial:** `Playwright`, `axe-core`, testes de permissão/transação/auditoria, logs estruturados, `typecheck`, `lint` |
| **API / Backend** | **Arquitetura própria** (`init-project.md`; Node/TS, Fastify/Express/Next Route Handlers/etc.) | **Desnecessário:** todas as skills `21st-*`, `higgsfield-*`, `frontend-design`, `motion-design`, `copywriting` | **Essencial:** `backend-architecture` (API Design/OpenAPI, camadas, DB, integrações idempotentes, erros/observabilidade), `application-security` (Auth/JWT, RBAC, rate limit, anti-SQLi/SSRF), **`context7`** | **Recomendado (a instalar no projeto alvo):** framework HTTP, `zod`/OpenAPI, ORM/driver, cliente de testes. **Desnecessário:** `Playwright` visual (salvo docs UI), Tailwind, GSAP | **Essencial:** testes unitários, contrato e negativos de segurança (`401`/`403`/`400`), health checks e logs estruturados sem PII |
| **Projeto Existente (Manutenção / Feature)** | **Respeitar 100% a arquitetura detectada** (`init-project.md` modo inspeção) | Selecionar apenas se a tarefa alterar UI (`frontend-design` / `design-refinement` / `accessibility-ux`) | Selecionar `backend-architecture` / `application-security` **somente** se a feature tocar APIs, DB, auth ou integrações | **Essencial:** `context7` para versões do `package.json` local; `repomix` (filtrado) se multi-módulo; **Fallback sem `serena`:** busca textual + `read_file` + `typecheck` | **Essencial:** suíte de testes e lint/build **nativa do projeto analisado** (não impor scripts do WEB TEMPLATE) |

---

## 2. Matriz por Classificação de Tarefa (Controle de Contexto)

| Classificação | Escopo | Contexto Carregado | Ferramentas Permitidas |
|---|---|---|---|
| **MICRO / Fast Track** | Bug isolado, ajuste de texto, token ou estilo em 1–2 arquivos | Apenas arquivo-alvo + regra aplicável. **Não carregar workflows completos** | Leitura direta (`read_file`), busca textual, `lint`/`typecheck`/teste pontual. Sem `repomix`, sem `lhci` completo |
| **STANDARD** | Nova seção, rota, componente ou feature localizada | Contexto do projeto + 1 workflow + 1–3 skills relevantes | `context7` (se dúvida de API), `Playwright`/`axe-core`/testes direcionados |
| **COMPLEX** | Novo projeto, landing page completa, SaaS/ERP/API ou refatoração multi-módulo | `AI_CAPABILITY_REGISTRY.md` + `AI_RESOURCE_SELECTION_MATRIX.md` + workflow completo + `Resource Selection Plan` | `context7`, `repomix` (filtrado sob decisão do `manager`), `Playwright`, `axe-core`, `lhci`, testes server-side |
| **REVIEW / QA** | Auditoria visual, SEO, A11y, performance, segurança ou pré-deploy | Workflow de auditoria + critérios de aceite + registro real de execução | `Playwright`, `axe-core`, `lhci`, validadores aplicáveis |

---

## 3. Template Obrigatório: `Resource Selection Plan`

Todo projeto novo relevante (frontend, landing page ou full-stack independente) deve preencher esta tabela antes de iniciar a implementação, usando **exclusivamente** recursos reais do [`AI_CAPABILITY_REGISTRY.md`](./AI_CAPABILITY_REGISTRY.md).

> **Regra de veracidade:** Bibliotecas não instaladas no boilerplate (`zod`, `prisma`, `drizzle-orm`, `vitest`, `gsap`, `motion`, etc.) **nunca** podem ser declaradas como já disponíveis no ambiente; devem ser marcadas como **"A instalar no projeto alvo após aprovação"**. Categorias que não se aplicam ao escopo (ex.: *Banco de dados* em LP estática) devem ser marcadas como `Desnecessário`.

```markdown
## Resource Selection Plan

- **Projeto / Contexto:** <WEB TEMPLATE | Projeto Independente (stack) | Projeto Existente>
- **Restrições declaradas:** <hospedagem, orçamento de JS, requisitos de dados/auth, proibições>

| Categoria | Classificação | Recurso Real Selecionado | Motivo | Forma de Utilização | Critério de Validação |
|---|---|---|---|---|---|
| Arquitetura de aplicação | Essencial | `<ex.: init-project.md + briefing-strategy>` | `<motivo>` | `<definir camadas/fluxos antes de codificar>` | `<plano aprovado e sem acoplamento indevido>` |
| Backend | Essencial / Desnecessário | `<ex.: backend-architecture + context7 (stack a instalar no alvo)>` | `<motivo>` | `<controllers -> casos de uso -> repositórios>` | `<testes unitários e de integração>` |
| Banco de dados | Essencial / Desnecessário | `<ex.: backend-architecture + PostgreSQL/ORM (a instalar no alvo)>` | `<motivo>` | `<modelagem relacional, índices, migrações>` | `<migração limpa + integridade/transações>` |
| API | Essencial / Desnecessário | `<ex.: backend-architecture + OpenAPI/schemas (a instalar no alvo)>` | `<motivo>` | `<contratos tipados, erros padronizados, paginação>` | `<testes de contrato HTTP e status codes>` |
| Autenticação e autorização | Essencial / Desnecessário | `<ex.: application-security + Auth/RBAC (a instalar no alvo)>` | `<motivo>` | `<sessão HttpOnly/JWT, deny-by-default, tenant/RBAC>` | `<testes negativos 401/403 e anti-IDOR>` |
| Segurança aplicada | Essencial | `<ex.: application-security (ou validate:security no WEB TEMPLATE)>` | `<motivo>` | `<validação server-side, rate limit, CSP, segredos>` | `<validação OWASP, CSP e env sem segredos>` |
| Integrações | Opcional / Desnecessário | `<ex.: backend-architecture (webhooks/retries) ou WhatsApp/form>` | `<motivo>` | `<timeouts, assinatura, chaves idempotentes>` | `<simulação de falha/replay e validação>` |
| Direção de Arte / UI | Essencial / Desnecessário | `<ex.: frontend-design + design-refinement + fallback sem 21st>` | `<motivo>` | `<7 fases / tokens / responsividade>` | `<inspeção visual 320–1440px sem P0/P1>` |
| Animações | Opcional / Desnecessário | `<ex.: CSS nativo (ou 1 lib: gsap/motion a instalar)>` | `<motivo>` | `<movimento funcional + prefers-reduced-motion>` | `<CLS 0.000 e teste reduced-motion>` |
| Testes server-side | Essencial / Desnecessário | `<ex.: node:test ou vitest (a instalar no alvo)>` | `<motivo>` | `<unitários, contrato de API, RBAC e transações>` | `<suíte server-side 100% aprovada>` |
| Testes QA / A11y / Perf / SEO | Essencial | `<ex.: Playwright CLI + axe-core + lhci>` | `<motivo>` | `<E2E 320–1440px, WCAG 2.2 AA, CWV lab>` | `<0 violações critical/serious, build real>` |
| Observabilidade | Essencial / Desnecessário | `<ex.: backend-architecture (logs JSON sem PII + health check)>` | `<motivo>` | `<correlationId, latência e erros tratados>` | `<endpoint health OK e ausência de PII/stack em logs>` |

### Lacunas e Recursos Explicitamente Excluídos
- **Lacunas do framework registradas:** `<ex.: ausência de subagente backend dedicado — conduzido pelo manager com backend-architecture, application-security e context7; libs DB/Auth a instalar no projeto alvo>`.
- **Recursos excluídos / indisponíveis:** `<ex.: Serena desabilitada -> fallback textual; 21st 401 -> fallback local; libs incompatíveis com a restrição>`.
```
