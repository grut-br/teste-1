# Plano Oficial do `manager` e `Resource Selection Plan` (Registro Integral)

> **Origem:** Saída autônoma do subagente canônico `manager` (`V2.2 Manager Orchestrator`, conversa `0dd098d9-9a49-426f-ac36-3a3a97b778b0`) atuando sob `.opencode/agents/manager.md` e `FRAMEWORK_INDEX.md` (V2.2).  
> **Nota de integridade:** Registrado sem reescrever as decisões do Manager. Para a estratégia de ativos visuais (Seção 6.2), adotou-se a variante segura sem hotlink, sem créditos Higgsfield e sem cópia de fotos pessoais de terceiros: imagens editoriais locais compatíveis via `image-generator` (Nano Banana integrado) para o Hero e o comparativo `ANTES / HOJE`, além de cartões estruturais demonstrativos no carrossel de provas sociais (sem fabricar prints bancários/depoimentos).

---

## 1. Classificação da Tarefa e Detecção de Contexto

- **Classificação:** `COMPLEX TASK` — recriação completa de landing page multi-seção orientada à conversão (9 blocos estruturais, 2 formulários demonstrativos, carrossel com lightbox, slider comparativo animado, canvas de fundo, áudio demonstrativo, toast, ~20 `@keyframes` e QA em 6 resoluções).
- **Contexto detectado:** Projeto independente / experimental isolado em `.ai-workspace/validation/landing-page-v2-test/`.
- **Precedência:** Não impor WEB TEMPLATE (`src/`, Next.js, Static Export, `npm run validate:*`, `PROJECT_STATUS.md`). Zero alterações no núcleo do framework ou configs globais.

## 2. Pre-flight Real do Arsenal

| Recurso | Instalado / Configurado | Conectado / Autenticado | Status Operacional Real | Evidência / Fallback |
|---|---|---|---|---|
| `context7` (MCP canônico) | Sim | Sim | **Utilizável** (evitar `mcp-integrations_context7`) | Docs locais / MDN |
| `repomix` (MCP canônico + CLI) | Sim (`1.19.0`) | Sim | **Utilizável / Desnecessário** para este escopo | `Select-String` + `read_file` |
| `serena` (MCP LSP) | `"disabled": true` | Não | **Indisponível** (WDAC `os error 4551`) | `Select-String` + `read_file` |
| `rg` (ripgrep) | Não encontrado | N/A | **Ausente no `PATH`** | `Select-String` no PowerShell 5.1 |
| `21st` (MCP + CLI) | Sim | Não (`Not signed in` / `HTTP 401`) | **Indisponível** | Composição local (`frontend-design` + `design-refinement`) |
| `higgsfield` (MCP + CLI `1.2.2`) | Sim | MCP desconectado; CLI bloqueada no sandbox (`Acesso negado`) | **Indisponível / Créditos vedados** | Ativos locais compatíveis sem créditos Higgsfield |
| `Chrome DevTools MCP` | Não disponível | Não (`ENOENT: DevToolsActivePort`) | **Indisponível** | **Playwright CLI + Chrome local (`channel: "chrome"`)** |
| `Playwright CLI` | Sim (`^1.65.0`) + Chrome local | Local | **Utilizável** (loopback `127.0.0.1` bloqueado no sandbox) | Protocolo `EACCES` → `BypassSandbox: true` só na inspeção |
| `@axe-core/playwright` | Sim (`^4.14.0`) | Local | **Utilizável** (sujeito ao loopback) | + revisão manual WCAG 2.2 AA |
| `Lighthouse CI` (`lhci`) | Sim (`0.16.0`) | Local | **Utilizável** (sujeito ao loopback) | Métricas Playwright ou registro explícito de bloqueio |
| `Node.js` / `npm` / `ESLint` / `TS` | `v24.11.1` / `11.6.2` / `^9.39.5` / `6.0.3` | Local | **Utilizável** | Atenção: `eslint .` raiz varre `.ai-workspace/validation/**` |

## 3. Workflow Selecionado pelo Manager

- **Workflow:** `.agents/workflows/new-landing-page.md` (7 Fases), adaptado para recriação fiel de referência real (Fase 3 focada em comparação estrutural/ajustes de usabilidade sobre os 2 defeitos observados na referência).

## 4. `Resource Selection Plan`

| Categoria | Classificação | Recurso Selecionado | Motivo |
|---|---|---|---|
| Arquitetura / Workflow | **Essencial** | `.agents/workflows/new-landing-page.md` + `briefing-strategy` + `copywriting` | Orquestrar as 7 fases e preservar rastreabilidade factual |
| Direção de Arte / UI | **Essencial** | `frontend-design` + `design-refinement` | Fidelidade visual, hierarquia, contraste e crítica qualitativa |
| Implementação Frontend | **Essencial** | HTML5 + CSS3 + JS vanilla ES Modules | Arquitetura agnóstica, leve, zero acoplamento ao WEB TEMPLATE |
| Animações | **Essencial (CSS nativo)** / **Desnecessário (libs)** | CSS `@keyframes` + Canvas 2D leve | Paridade com os 20 `@keyframes` da referência sem bundle extra |
| Tipografia | **Recomendado** | Google Fonts (`Anton` 400 + `Montserrat` 500–900, `display=swap`) | Paridade tipográfica exata com fallback de sistema |
| Geração AI Higgsfield | **Indisponível (+ Fallback)** | `higgsfield` MCP/CLI | Bloqueado no sandbox + vedação a créditos |
| Catálogo UI `21st` | **Indisponível (+ Fallback)** | `21st` MCP/CLI | `Not signed in` / `HTTP 401` |
| Docs Técnicas | **Opcional** | `context7` MCP (canônico) | Somente se houver dúvida real de API |
| Busca / LSP | **Indisponível (+ Fallback)** | `serena` → `Select-String` + `read_file` | `serena` desabilitada; `rg` ausente |
| Empacotamento | **Desnecessário** | `repomix` | Escopo pequeno e isolado |
| Browser MCP | **Indisponível (+ Fallback)** | `Chrome DevTools MCP` → `Playwright CLI` + Chrome | `ENOENT: DevToolsActivePort` |
| QA / Acessibilidade | **Essencial** | `Playwright CLI` + `@axe-core/playwright` + `accessibility-ux` + `quality-assurance` | 6 viewports, console, rede, imagens, formulários e WCAG 2.2 AA |
| Performance / SEO | **Recomendado / Essencial** | `performance-engineering` + `seo-engineering` (+ `lhci` opcional) | Semântica, metadata `noindex, nofollow`, CLS/lazy-loading |
| Backend / Segurança Server | **Desnecessário** | `backend-architecture` / `application-security` | Sem servidor, banco ou auth |
| Validadores `validate:*` | **Desnecessário** | Scripts `validate:*` da raiz | Exclusivos do WEB TEMPLATE |

## 5. Agentes e Skills (29/29 contabilizadas)

- **Agentes canônicos (5/5):** `manager`, `design-specialist`, `frontend-specialist`, `seo-specialist`, `qa-specialist` (somente leitura na auditoria).
- **Skills selecionadas (8/29):** `briefing-strategy`, `copywriting`, `frontend-design`, `design-refinement`, `seo-engineering`, `accessibility-ux`, `performance-engineering`, `quality-assurance`.
- **Skills não carregadas (21/29):** `frontend-implementation` (React/Next.js/WEB TEMPLATE), `motion-design` (sem libs além de CSS/Canvas nativo), `backend-architecture`, `application-security`, 8 skills `21st-*`, 9 skills `higgsfield-*`.

## 6. Decisão Arquitetural e Stack

- **Stack:** HTML5 semântico + CSS3 nativo (`custom properties`, `@keyframes`, Grid/Flexbox) + JS vanilla ES Modules (`app.js`), zero `node_modules` adicional e zero `.ts`/`.tsx`.
- **Compatibilidade raiz:** todo `.js`/`.mjs` precisa passar limpo em `eslint .` da raiz.
- **Formulários:** 100% demonstrativos locais (`label` visível, DDI sem truncamento, máscara BR `(DD) 9XXXX-XXXX`, estados de `loading`, erro e sucesso local, zero requisições externas).
- **Defeitos da referência a corrigir:** (1) botão flutuante de áudio sobrepondo `"SEU PRIMEIRO NOME"` no mobile `390px`; (2) `<select>` de DDI truncando `"BR +55 · B"` no desktop.

## 7. Critérios de Aceite

- Zero alterações fora de `.ai-workspace/validation/landing-page-v2-test/` (e relatório final na raiz).
- `0` erros no ESLint da raiz sobre `.ai-workspace/validation/landing-page-v2-test`.
- `0` overflow horizontal em `320px`, `375px`, `390px`, `768px`, `1024px` e `1440px`.
- `0` erros de console, `pageerror`, falhas HTTP `>= 400` ou imagens quebradas.
- `0` requisições externas ao submeter formulários.
- `0` violações `critical`/`serious` no `@axe-core/playwright` (WCAG 2.2 AA).
- Avaliação qualitativa explícita dos 10 atributos visuais do `new-landing-page.md` nas capturas reais (sem nota numérica inventada).
