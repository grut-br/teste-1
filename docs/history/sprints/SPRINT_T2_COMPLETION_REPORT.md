# Relatório de Conclusão — Sprint T2 (Landing Page Readiness & Performance Baseline)

**Data de conclusão:** 2026-12-06  
**Branch:** `main`  
**HEAD:** `d069710e668ccf26b3730e1da7d4c3d133efb7a1` (`Initial commit` — sem commits automáticos)  
**Pré-requisito:** Sprint T1 concluída e aprovada (`SPRINT_T1_COMPLETION_REPORT.md`)

---

## 1. Resumo executivo

A **Sprint T2** preparou e certificou a base técnica do **WEB TEMPLATE** para receber uma landing page comercial na próxima sprint (T3), estabelecendo uma baseline real de **Lighthouse**, **Core Web Vitals de laboratório**, **inspeção visual nos 5 viewports** e **acessibilidade WCAG 2.2 AA**.

Principais resultados:
- **Briefing investigado sem invenção de dados:** Não existia briefing comercial prévio no repositório. Foi criado `docs/landing-page/LANDING_PAGE_BRIEF.md` separando fatos confirmados, **15 lacunas pendentes de decisão do usuário** e recomendações técnicas; `site.ts`, `seo.ts`, `conversion.ts` e `security.ts` foram preservados em estado neutro e seguro.
- **Baseline Lighthouse real (Desktop e Mobile):** Na **Homepage `/`** em build de produção (`out/`, mediana de 3 execuções), obteve **Performance=100, Accessibility=100, Best Practices=96, SEO=100**, com **LCP=0,21s (desktop) / 0,76s (mobile)**, **CLS=0,000**, **TBT=0ms / 35ms** e **JS transferido por rota = 133,4 KiB** (distinto dos `604,9 KiB` totais compilados em `.next/static/chunks`).
- **Defeitos reais descobertos e corrigidos em `src/styles/globals.css` (`ADR-T2-002`):** A auditoria visual, responsiva e `axe-core` nos 5 Starter Kits identificou: (1) overflow horizontal `343 > 320` em `/starter-kits/institutional` a `320px` (**P0**); (2) `.starter-kit-demo` sem `background`/`color`, quebrando o contraste do tema escuro `technology` em `landing` e `local-business` (**P1**, `A11y=95/96` no Lighthouse e violação `serious` no `axe-core`); e (3) `.ds-link` sobrescrevendo `.ds-button--primary` (**P1**). Após correção cirúrgica em `src/styles/globals.css`, todos os achados P0/P1 foram eliminados, levando `A11y` a **100/100** em todas as rotas e **11/11** no `audit:accessibility`.
- **Integridade preservada:** Componentes React (`src/components/`, `src/starter-kits/`, `src/features/`), proteção de produção dos Starter Kits (`ADR-W8-002`) e Agent Framework V2.2 permaneceram intactos.

---

## 2. Diagnóstico inicial

Reprodução do estado técnico herdado da T1 antes das alterações da T2:
- **Git:** branch `main`, HEAD `d069710e668ccf26b3730e1da7d4c3d133efb7a1`, com os arquivos estabilizados da Sprint T1 presentes no working tree.
- **Stack confirmada:** Next.js `16.4.6` (Turbopack `workerThreads`), React `19.3.1`, Tailwind CSS `4.3.5`, TypeScript `6.0.3`.
- **Medições iniciais reproduzidas:**
  - `npm run validate:performance`: `604.9 KiB` de chunks JS compilados totais (aviso médio informativo; orçamento de 6 Client Components respeitado).
  - `npm run validate:framework`, `validate:security`, `validate:conversion` (7/7 testes unitários), `validate:seo`, `validate:static`, `validate:runtime`: todos aprovados.
  - `npm audit` e `npm audit --omit=dev`: `found 0 vulnerabilities`.
- **Infraestrutura Lighthouse existente:** `lighthouserc.json` e `scripts/audit-lighthouse.mjs` existiam com coleta simples (1 run Desktop apenas em `out/index.html`, sem Mobile, sem Starter Kits e sem tabela consolidada em `reports/lighthouse/`). `lhci@0.16.0` e Chrome (`C:\Program Files\Google\Chrome\Application\chrome.exe`) disponíveis no ambiente.

---

## 3. Briefing comercial encontrado ou criado

- **Briefing encontrado no repositório:** Nenhum briefing de cliente/marca específico foi encontrado em `docs/`, `.ai-workspace/`, `src/content/` ou `src/config/`. O repositório contém exclusivamente o núcleo neutro `WEB TEMPLATE`.
- **Documento criado:** [`docs/landing-page/LANDING_PAGE_BRIEF.md`](../../landing-page/LANDING_PAGE_BRIEF.md), organizado em:
  1. **Fatos confirmados no repositório** (stack, perfis Static Export/Runtime, 3 temas, 5 Starter Kits, fluxo WhatsApp + formulário sem backend, analytics desligado e CSP restrita).
  2. **15 lacunas e decisões pendentes** que dependem de aprovação explícita do usuário antes da Sprint T3.
  3. **Hipóteses e sugestões técnicas** (derivação sugerida a partir do contrato do Starter Kit `landing`, `Static Export` como perfil prioritário e conversão local até existir backend aprovado).
  4. **Impacto na Sprint T2** (manutenção das configurações comerciais em estado neutro e seguro).

---

## 4. Decisões confirmadas e pendências

### Decisões confirmadas na Sprint T2
- Preservar `src/config/site.ts`, `src/config/seo.ts`, `src/config/conversion.ts` e `src/config/security.ts` sem dados fictícios de empresa, domínio, contatos ou JSON-LD comercial inventado.
- Manter `ADR-W8-002` intacto (Starter Kits retornam `notFound()`/`HTTP 404` em produção); auditar `/` em **produção (`out/`)** e os 5 Starter Kits em `next dev` como referência (`ADR-T2-001`).
- Corrigir exclusivamente em `src/styles/globals.css` os defeitos genéricos P0/P1 encontrados pela auditoria real (`ADR-T2-002`).

### Pendências de briefing (aguardando definição do usuário para T3)
1. Nome comercial da marca e domínio público previsto (`NEXT_PUBLIC_SITE_URL` / `siteConfig.url`).
2. Segmento de atuação (para `seoConfig.business.type`), público-alvo e problema principal.
3. Produto/serviço oferecido, proposta de valor, diferenciais comprováveis e tom de voz.
4. Objetivo principal da landing page, CTA principal e canal/número real de WhatsApp/e-mail/telefone.
5. Identidade visual definitiva, referências visuais e ativos gráficos aprovados (`public/images/`, `favicon.ico`).
6. Eventuais integrações externas aprovadas (analytics após consentimento, YouTube/Vimeo, formulário externo) para liberação pontual na CSP (`securityCspOrigins` + `.htaccess`).

---

## 5. Arquivos alterados e adicionados na Sprint T2

### Modificados
- `.gitignore` — ignorar `reports/lighthouse/raw/` e `reports/visual/` (mantendo leves `summary.json` e `BASELINE_REPORT.md`).
- `lighthouserc.json` — `numberOfRuns: 3` e metas de referência (`0.9` Perf, `0.95` A11y/BP/SEO) como `warn`.
- `scripts/audit-lighthouse.mjs` — coleta Desktop + Mobile em `/` (produção `out/`, 3 execuções) e opcionalmente nos 5 Starter Kits em `next dev` (`--include-starter-kits` / `LH_INCLUDE_STARTER_KITS=1`, 2 execuções), gerando `reports/lighthouse/summary.json` e `reports/lighthouse/BASELINE_REPORT.md`.
- `src/styles/globals.css` — correções P0/P1 (`ADR-T2-002`): `--type-display: clamp(2rem, 7vw, 5.8rem)`, `overflow-wrap: break-word` em `.ds-heading`, `min-width: 0` em colunas de grid, `text-decoration: none` em `.ds-button`, `.ds-link:not(.ds-button)`, e `background`/`color`/`min-height` em `.starter-kit-demo`.
- `tests/accessibility/axe.spec.ts` — inclusão dos 5 Starter Kits na auditoria WCAG 2.2 AA e teste de teclado/foco/erro/`prefers-reduced-motion` (`11` testes no total).
- `tests/e2e/site.spec.ts` — verificação de ausência de overflow horizontal em `320px` nos 5 Starter Kits.
- `docs/architecture/ARCHITECTURE_DECISIONS.md` — inclusão de `ADR-T2-001` e `ADR-T2-002`.
- `PROJECT_STATUS.md` — atualização de estado para Sprint T2 concluída preservando histórico W0–W9, V2.2 e T1.

### Adicionados
- `docs/landing-page/LANDING_PAGE_BRIEF.md`
- `scripts/inspect-responsiveness.mjs`
- `reports/lighthouse/BASELINE_REPORT.md`
- `reports/lighthouse/summary.json`
- `SPRINT_T2_COMPLETION_REPORT.md`
*(Artefatos locais ignorados pelo Git: `reports/lighthouse/raw/` e `reports/visual/`)*

---

## 6. Configurações de site, SEO e conversão

Mantidas íntegras, neutras e validadas para projetos derivados:
- `src/config/site.ts`: `siteName: "WEB TEMPLATE"`, `url: ""`, `publicationProfile: "static"`, `visualTheme: "clinic"`, `contact` vazio e `features` desativados.
- `src/config/seo.ts`: `business.type: "Organization"`, `indexable: true` para `/`, sem endereços/avaliações/preços fictícios; `src/app/robots.ts` bloqueia `/components`, `/design-system`, `/conversion`, `/starter-kits` e `/api/`; `src/app/sitemap.ts` lista apenas `/` quando domínio público está configurado.
- `src/config/conversion.ts`: `analytics.enabled: false`, `requiresConsent: true`, `provider: "none"`, `whatsapp.phone: ""`, governança verificada por `npm run validate:conversion`.

---

## 7. Alterações de CSP

**Nenhuma alteração necessária na CSP nesta sprint.**  
Como não há integrações externas aprovadas no briefing (GA4, GTM, YouTube, Vimeo ou formulários terceiros), `src/config/security.ts` e `public/.htaccess` foram preservados com a política restrita estabelecida na T1 (`default-src 'self'; base-uri 'self'; object-src 'none'; frame-ancestors 'none'; form-action 'self' https://wa.me; frame-src 'none'; media-src 'self'; img-src 'self' data: https:; style-src 'self' 'unsafe-inline'; script-src 'self' 'unsafe-inline'; font-src 'self' data:; connect-src 'self'`), aprovada por `npm run validate:security` e `npm run validate:runtime`.

---

## 8. Resultados Lighthouse por rota e dispositivo

**Ambiente:** Lighthouse `13.6.0` (`@lhci/cli@0.16.0`), Google Chrome (`C:\Program Files\Google\Chrome\Application\chrome.exe`), medição pós-correção `ADR-T2-002` (em `2026-12-06T05:28:39.688Z`). Valores representam a **mediana** das execuções.

| Rota | Ambiente | Dispositivo | Execuções | Perf | A11y | Best Practices | SEO | JS Transf. | CSS Transf. |
|---|---|---|---:|---:|---:|---:|---:|---:|---:|
| `/` | Produção (`out/`) | desktop | 3 | **100** | **100** | **96** | **100** | **133.4 KiB** | **9.2 KiB** |
| `/` | Produção (`out/`) | mobile | 3 | **100** | **100** | **96** | **100** | **133.4 KiB** | **9.2 KiB** |
| `/starter-kits/institutional` | Dev (`next dev`) | desktop | 2 | 100 | 100 | 96 | 63 | 815.5 KiB | 10.2 KiB |
| `/starter-kits/institutional` | Dev (`next dev`) | mobile | 2 | 100 | 100 | 96 | 63 | 815.5 KiB | 10.2 KiB |
| `/starter-kits/landing` | Dev (`next dev`) | desktop | 2 | 100 | 100 | 96 | 63 | 815.5 KiB | 10.2 KiB |
| `/starter-kits/landing` | Dev (`next dev`) | mobile | 2 | 100 | 100 | 96 | 63 | 815.5 KiB | 10.2 KiB |
| `/starter-kits/clinic` | Dev (`next dev`) | desktop | 2 | 100 | 100 | 96 | 63 | 815.5 KiB | 10.2 KiB |
| `/starter-kits/clinic` | Dev (`next dev`) | mobile | 2 | 100 | 100 | 96 | 63 | 815.5 KiB | 10.2 KiB |
| `/starter-kits/professional` | Dev (`next dev`) | desktop | 2 | 100 | 100 | 96 | 63 | 815.5 KiB | 10.2 KiB |
| `/starter-kits/professional` | Dev (`next dev`) | mobile | 2 | 100 | 100 | 96 | 63 | 815.5 KiB | 10.2 KiB |
| `/starter-kits/local-business` | Dev (`next dev`) | desktop | 2 | 100 | 100 | 96 | 63 | 815.5 KiB | 10.2 KiB |
| `/starter-kits/local-business` | Dev (`next dev`) | mobile | 2 | 100 | 100 | 96 | 63 | 815.5 KiB | 10.2 KiB |

**Notas transparentes sobre as pontuações:**
- **Best Practices = 96 em `/` (Produção):** Única penalização observada no LHR (`errors-in-console`) deve-se ao `404` de `/favicon.ico` (ainda não existe ícone de marca em `public/`).
- **Starter Kits em `next dev`:** `SEO = 63` é intencional porque `src/app/starter-kits/[kit]/page.tsx` define `robots: { index: false, follow: false }` e `notFound()` em produção (`ADR-W8-002`); `JS Transf. = 815.5 KiB` reflete o runtime de desenvolvimento não minificado (em `/` de produção são apenas `133.4 KiB`).
- **Evolução na própria T2:** Antes da correção `ADR-T2-002`, `/starter-kits/landing` marcava `A11y=95` e `/starter-kits/local-business` marcava `A11y=96` por falha de `color-contrast`; após a correção, ambos atingiram **100/100**.

---

## 9. Métricas de Core Web Vitals e Laboratório

> **Distinção Lab vs Campo:** Todas as métricas abaixo são de **laboratório** (Lighthouse). **INP** de campo exige interação real de usuários; `TBT` e `Max Potential FID` são apresentados explicitamente como proxies laboratoriais, não como substituto de INP de campo aprovado.

| Rota | Dispositivo | LCP (Meta ≤ 2,5s) | CLS (Meta ≤ 0,1) | FCP | TBT | Speed Index | Max Potential FID *(proxy lab)* |
|---|---|---:|---:|---:|---:|---:|---:|
| `/` (Prod) | desktop | **0,21 s** | **0,000** | 205 ms | 0 ms | 205 ms | 19 ms |
| `/` (Prod) | mobile | **0,76 s** | **0,000** | 757 ms | 35 ms | 757 ms | 85 ms |
| `/starter-kits/institutional` (Dev) | desktop / mobile | 0,21 s / 0,76 s | 0,000 | 212 / 760 ms | 0 / 67 ms | 213 / 760 ms | 37 / 129 ms |
| `/starter-kits/landing` (Dev) | desktop / mobile | 0,21 s / 0,76 s | 0,000 | 209 / 758 ms | 0 / 65 ms | 209 / 758 ms | 22 / 139 ms |
| `/starter-kits/clinic` (Dev) | desktop / mobile | 0,21 s / 0,76 s | 0,000 | 209 / 760 ms | 0 / 69 ms | 209 / 760 ms | 28 / 140 ms |
| `/starter-kits/professional` (Dev) | desktop / mobile | 0,21 s / 0,76 s | 0,000 | 208 / 759 ms | 0 / 59 ms | 208 / 759 ms | 34 / 129 ms |
| `/starter-kits/local-business` (Dev) | desktop / mobile | 0,21 s / 0,76 s | 0,000 | 209 / 760 ms | 0 / 78 ms | 217 / 760 ms | 31 / 137 ms |

---

## 10. Inspeção responsiva (320px, 390px, 768px, 1024px, 1440px)

Executada via `scripts/inspect-responsiveness.mjs` (Playwright + Chrome real) nas **30 combinações** (`/` e 5 Starter Kits × 5 viewports), complementada pela inspeção visual das capturas PNG em `reports/visual/` (`home-390.png`, `home-1440.png`, `landing-390.png`, `landing-1440.png`, `institutional-390.png`).

### Achados encontrados, corrigidos e residuais

| Severidade | Rota / Viewport | Descrição | Status na T2 |
|---|---|---|---|
| **P0** | `/starter-kits/institutional` (`320px`) | Overflow horizontal (`343 > 320`) | **Corrigido** (`ADR-T2-002`); revalidado com `0` overflow |
| **P1** | Todos os Starter Kits (30 checks) | `.starter-kit-demo` com fundo transparente sobre `body`, quebrando contraste em `landing` e `local-business` (`technology`) | **Corrigido** (`ADR-T2-002`); capturas e `axe-core` confirmam fundo e contraste corretos |
| **P1** | Botões-link primários (`.ds-link.ds-button--primary`) | Regra `.ds-link` sobrescrevia `color: var(--color-primary-contrast)` | **Corrigido** (`ADR-T2-002`) |
| **P2** | Starter Kits (`768px`, `1024px`, `1440px`) | Link CTA `"Contato"` no Header usa `.ds-button--sm` (`height: 36px`, abaixo de `44px`) | **Registrado para T3** (não bloqueante; preservado `Header.tsx` sem alteração) |
| **P2** | Starter Kits `landing` / `local-business` (`320px`, `390px`) | Subpixel de botão `"Menu"` arredondado em `44px` detectado pelo limiar `< 44` | **Registrado para T3** (informativo) |
| **P3** | Global (`public/`) | Ausência de `favicon.ico` gera `404` no console (impacta Lighthouse BP `96/100`) | **Registrado para T3** (aguarda logo/ícone da marca) |

**Resultado final nas 30 combinações rota×viewport:**
- Overflow horizontal: **0/30** (`All overflow false: true`).
- Hierarquia de headings (`h1` único, sem saltos): **30/30**.
- Foco visível por teclado (`Tab` com `outlineStyle !== "none"`): **30/30**.
- Imagens quebradas ou sem `alt`: **0/30**.
- `pageErrors` JS: **0/30**. *(Em `next dev` sobre `127.0.0.1`, o console registrou apenas falha de handshake do WebSocket de HMR `/_next/hmr`, inexistente em produção)*.

---

## 11. Auditoria de acessibilidade

- **`npm run validate:accessibility`:** **PASSOU** (idioma `<html lang="pt-BR">`, menu com `aria-expanded` e `aria-controls`, formulário com `aria-invalid`, `aria-describedby`, `role="alert"`, `role="status"`, `useId`, `:focus-visible`, `prefers-reduced-motion`, `alt` em imagens).
- **`npm run audit:accessibility` (`@axe-core/playwright` — tags `wcag2a`, `wcag2aa`, `wcag21a`, `wcag21aa`, `wcag22aa`):**
  - **Antes da correção CSS:** 8/11 passaram, 2 falhas `serious` (`color-contrast` em `/starter-kits/landing` e `/starter-kits/local-business`) + 1 falha de formato numérico na asserção de `transitionDuration`.
  - **Após correção `ADR-T2-002`:** **11/11 passaram** (`14,0s`):
    - **0 violações** (`critical: 0`, `serious: 0`, `moderate: 0`, `minor: 0`) em `/`, `/components`, `/conversion`, `/design-system` e nos 5 Starter Kits (`/starter-kits/institutional`, `/starter-kits/landing`, `/starter-kits/clinic`, `/starter-kits/professional`, `/starter-kits/local-business`).
    - Navegação por teclado (`Tab` com foco visível), menu mobile (`aria-expanded`), validação acessível de formulário (`aria-invalid` + `role="alert"`) e `prefers-reduced-motion: reduce` (`<= 0.001s`) validados em `/starter-kits/clinic`.
    - Teste de detecção ativa (`image-alt`, `label`, `button-name`, `color-contrast`) aprovado.

---

## 12. Resultados de testes e validações finais

| Comando | Ambiente | Resultado |
|---|---|---|
| `npm ci` | Sandbox | **PASSOU** (exit 0) |
| `npm run lint` | Sandbox | **PASSOU** (exit 0) |
| `npm run typecheck` | Sandbox | **PASSOU** (exit 0) |
| `npm run build:static` (limpo pós-edições) | Sandbox | **PASSOU** (exit 0) |
| `npm run validate:static` | `BypassSandbox: true` | **PASSOU** (HTTP 200; laboratórios sem vazamento) |
| `npm run validate:seo` | Sandbox | **PASSOU** (metadata, JSON-LD, sitemap sem URLs fabricadas, robots) |
| `LH_INCLUDE_STARTER_KITS=1 npm run audit:lighthouse` | `BypassSandbox: true` | **PASSOU** (12 combinações; `/` Perf=100 A11y=100 BP=96 SEO=100) |
| `npm run build:runtime` (limpo pós-edições) | Sandbox | **PASSOU** (exit 0) |
| `npm run validate:runtime` | `BypassSandbox: true` | **PASSOU** (HTTP 200; 6 headers incl. CSP; SEO 200; laboratórios/kits 404) |
| `npm run validate:design-system` | Sandbox | **PASSOU** (exit 0) |
| `npm run validate:components` | Sandbox | **PASSOU** (exit 0) |
| `npm run validate:starter-kits` | Sandbox | **PASSOU** (exit 0; 5 kits e âncoras íntegras) |
| `npm run validate:performance` | Sandbox | **PASSOU** (`604.9 KiB` chunks compilados totais; aviso informativo) |
| `npm run validate:accessibility` | Sandbox | **PASSOU** (exit 0) |
| `npm run validate:security` | Sandbox | **PASSOU** (exit 0; paridade CSP Runtime e `.htaccess`) |
| `npm run validate:conversion` | Sandbox | **PASSOU** (7/7 testes unitários em `tests/unit/analytics-events.test.mjs`) |
| `npm run validate:framework` | Sandbox | **PASSOU** (Agent Framework V2.2 intacto) |
| `npm run test:e2e` | `BypassSandbox: true` | **PASSOU** (**12/12**, `11,8s`) |
| `npm run audit:accessibility` | `BypassSandbox: true` | **PASSOU** (**11/11**, `14,0s`) |
| `npm audit` | `BypassSandbox: true` | **PASSOU** (`found 0 vulnerabilities`) |
| `npm audit --omit=dev` | `BypassSandbox: true` | **PASSOU** (`found 0 vulnerabilities`) |

*(Observação transparente: comandos com bind/conexão loopback em `127.0.0.1`/`localhost`, Chrome ou registry npm utilizaram `BypassSandbox: true` conforme limitação do sandbox Windows registrada na T1).*

---

## 13. Comparação com o baseline da T1

| Métrica / Indicador | Baseline T1 | Resultado T2 | Variação |
|---|---:|---:|---|
| JS compilado total (`.next/static/chunks`) | 604,9 KiB | 604,9 KiB | Estável (`0 KiB`) |
| JS transferido na rota `/` (Produção) | *Não medido na T1* | **133,4 KiB** | Nova métrica real de rota |
| CSS transferido na rota `/` (Produção) | *Não medido na T1* | **9,2 KiB** | Nova métrica real de rota |
| Lighthouse `/` (Desktop / Mobile) | *Não executado na T1* | Perf 100, A11y 100, BP 96, SEO 100 | Baseline estabelecido |
| Testes E2E (`test:e2e`) | 12/12 | **12/12** (+ regressão `320px` nos 5 kits) | Cobertura ampliada |
| Auditoria `axe-core` (`audit:accessibility`) | 5/5 (4 rotas) | **11/11** (9 rotas + teclado/reduced-motion) | Cobertura ampliada |
| Vulnerabilidades (`npm audit` / prod) | 0 / 0 | **0 / 0** | Mantido zerado |
| Defeitos P0/P1 visuais/responsivos nos Starter Kits | *Não inspecionado* | 3 encontrados → **0 remanescentes** | Resolvidos em `globals.css` |

---

## 14. Impacto nos Starter Kits

- Nenhum arquivo em `src/starter-kits/` foi modificado; os contratos, composições e conteúdos demonstrativos permanecem intactos e protegidos por `notFound()` em produção.
- A correção em `src/styles/globals.css` (`ADR-T2-002`) corrigiu problemas estruturais que afetavam todos os cinco kits (`institutional` em `320px`, contraste de `.starter-kit-demo` em `landing` e `local-business`, e legibilidade de `.ds-button--primary` em links).

---

## 15. Impacto no Agent Framework

- **Zero alterações** em `.agents/`, `.opencode/`, nas **27 skills** (10 base + 8 21st.dev + 9 Higgsfield), nos **11 workflows**, nos **5 papéis** ou nos **5 MCPs**.
- Validado integralmente por `npm run validate:framework`.

---

## 16. Riscos residuais

1. **Briefing comercial pendente:** Sem as 15 definições listadas em `docs/landing-page/LANDING_PAGE_BRIEF.md`, a configuração de marca/domínio/WhatsApp/CSP para a landing page real permanece bloqueada até aprovação do usuário.
2. **Core Web Vitals de campo:** Métricas Lighthouse representam condições laboratoriais em `/` (que atualmente possui conteúdo mínimo de shell); quando a landing page real for implementada na T3 com imagens, copy e eventuais integrações, toda a bateria Lighthouse deverá ser reexecutada.
3. **Melhorias P2/P3 registradas:** Altura do CTA do header (`.ds-button--sm` = `36px`) e ausência de `public/favicon.ico` (`BP=96/100`).
4. **HMR WebSocket em `next dev` via `127.0.0.1`:** Observado erro de console apenas no servidor de desenvolvimento (`/_next/hmr`); não ocorre em produção (`out/` nem `next start`).

---

## 17. Estado do Git

- **Branch:** `main`
- **HEAD:** `d069710e668ccf26b3730e1da7d4c3d133efb7a1`
- **Commits criados:** **0** (todas as alterações mantidas em working tree conforme instrução).

---

## 18. Recomendação objetiva para T3

1. **Coletar e aprovar com o usuário o briefing comercial** preenchendo os 15 itens de `docs/landing-page/LANDING_PAGE_BRIEF.md` (nome da marca, oferta, público-alvo, dor, proposta de valor, diferenciais, objetivo, CTA principal, canal/WhatsApp real, tom de voz, identidade visual, referências/imagens, domínio público e eventuais integrações externas para CSP).
2. **Somente após aprovação do briefing**, aplicar as configurações em `src/config/site.ts`, `src/config/seo.ts`, `src/config/conversion.ts`, `src/config/security.ts` (+ `public/.htaccess`), adicionar `public/favicon.ico` e construir a landing page alvo na Sprint T3, reexecutando `audit:lighthouse`, `inspect-responsiveness.mjs`, `audit:accessibility` e os validadores de `Static Export` e `Runtime` sobre a página comercial final.

*Sprint T2 encerrada. Aguardando aprovação explícita e informações de briefing antes de iniciar a Sprint T3.*
