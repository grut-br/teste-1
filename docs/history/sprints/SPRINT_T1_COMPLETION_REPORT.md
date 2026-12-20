# Relatório de Conclusão — Sprint T1 (WEB TEMPLATE Technical Stabilization)

**Data de conclusão:** 2026-12-06  
**Branch inicial / final:** `main`  
**Commit base (HEAD):** `d069710e668ccf26b3730e1da7d4c3d133efb7a1` (`Initial commit`)  
**Observação sobre referência:** O arquivo `WEB_LANDING_PAGE_READINESS_AUDIT.md` não estava versionado na raiz do repositório; todos os achados P0 e P1 especificados no escopo da Sprint T1 foram diagnosticados diretamente no código/ambiente e cruzados com `WEB_TEMPLATE_FINAL_AUDIT.md` (auditoria W9).

---

## 1. Resumo executivo

A Sprint T1 estabilizou o **WEB TEMPLATE** nos dois perfis de publicação (**Static Export** e **Next.js Runtime**), resolvendo o bloqueador P0 de build (`TurbopackInternalError` em `src/styles/globals.css`) e todos os itens P1 de segurança, dependências, governança de conversão, navegação dos Starter Kits, `robots.txt` e parametrização de validadores.

Principais conquistas:
- Builds limpos (`npm run build:static` e `npm run build:runtime`) e respectivos validadores (`npm run validate:static` e `npm run validate:runtime`) executados e aprovados sobre artefatos novos gerados nesta sprint.
- Dependências principais fixadas sem `"latest"` em `package.json`; vulnerabilidades de `npm audit` reduzidas de **8 (1 crítica + 7 moderadas)** para **0** (e **0** em produção via `npm audit --omit=dev`), sem `--force` e sem `overrides`.
- `trackEvent` em `src/lib/analytics/events.ts` passou a respeitar `conversionConfig.analytics.enabled` e `requiresConsent`, preservando o filtro de dados pessoais, com 7 testes unitários e validação E2E.
- Âncora `#beneficios` e demais âncoras internas dos 5 Starter Kits corrigidas e verificadas em build, script e Playwright.
- `src/app/robots.ts` atualizado para bloquear `/conversion` e `/starter-kits` sem impedir páginas comerciais legítimas.
- Content Security Policy (CSP) unificada entre Next.js Runtime (`src/config/security.ts`) e Static Export (`public/.htaccess`), com guia de extensão documentado em `docs/security/HEADERS.md`.
- Agent Framework V2.2 preservado integralmente (zero alterações em `.agents/` ou nas 27 skills).

---

## 2. Diagnóstico original do build

- **Ambiente verificado:** Windows (PowerShell 5.1), Node.js `v24.11.1`, npm `11.6.2`, Next.js `16.4.6` (Turbopack), `@tailwindcss/postcss` `4.3.5`, `tailwindcss` `4.3.5`.
- **Configuração original:** `next.config.ts` sem estratégia explícita para plugins Turbopack; `postcss.config.mjs` declarando `"@tailwindcss/postcss": {}`; `src/styles/globals.css` iniciando com `@import "tailwindcss";`.
- **Reprodução controlada no sandbox (`BypassSandbox: false`) antes da correção:**
  `npm run build:static` falhou em `41s` com exit code `1`:
  ```text
  Error [TurbopackInternalError]: Failed to write app endpoint /page
  Caused by:
  - [project]/src/styles/globals.css [app-client] (css)
  - creating new process
  - node process exited before we could connect to it with exit code: 0
  ```
- **Comparação fora do sandbox (`BypassSandbox: true`) antes da correção:**
  Após limpar `.next` e `out`, `npm run build:static` com `BypassSandbox: true` concluiu com exit code `0` (~4,5s após inicialização).
- **Evidência complementar de rede local no sandbox:** `npm run validate:static` no sandbox falhou com `connect EACCES 127.0.0.1:<porta>`, confirmando o bloqueio de sockets loopback locais no ambiente sandboxed no Windows.

---

## 3. Causa raiz identificada

No Next.js `16.4.6` (confirmado em `node_modules/next/dist/server/config-shared.d.ts`, linhas 675–691), `experimental.turbopackPluginRuntimeStrategy` usa como padrão `"childProcesses"`, que cria um pool de subprocessos Node.js para avaliar loaders e PostCSS (`@tailwindcss/postcss` sobre `src/styles/globals.css`) comunicando-se via **sockets locais (`127.0.0.1`)**.

Em ambientes Windows com restrição de comunicação loopback/socket entre subprocessos (como o sandbox de execução), o processo filho encerra antes que o Turbopack consiga conectar ao socket IPC (`node process exited before we could connect to it with exit code: 0`), disparando `TurbopackInternalError`. O problema não era cache corrompido (`.next/` sequer existia no repositório limpo), e sim o modelo padrão de IPC por child processes no Windows restrito.

---

## 4. Soluções implementadas

1. **Build Turbopack resiliente (`next.config.ts` — ADR-T1-001):**
   Adicionada a opção oficial `experimental: { turbopackPluginRuntimeStrategy: "workerThreads" }`. Isso executa o pipeline PostCSS/Tailwind em **Worker Threads** dentro do mesmo processo principal do Next.js (totalmente compatível com Node.js `v24.11.1`, abaixo da faixa `>= 24.13.1` citada na documentação interna do Next.js), preservando o Turbopack ativo sem regredir para Webpack legado e mantendo intactos `Static Export` (`output: "export"`, `images: { unoptimized: true }`) e `Runtime` (`headers()`).
2. **CSP coerente entre Runtime e Static Export (`src/config/security.ts`, `public/.htaccess`, `docs/security/HEADERS.md` — ADR-T1-003):**
   Implementados `securityCspOrigins`, `buildContentSecurityPolicy`, `productionContentSecurityPolicy` e `contentSecurityPolicy`, adicionando `Content-Security-Policy` em `runtimeSecurityHeaders`. Paridade exata em produção com `public/.htaccess` (`default-src 'self'; base-uri 'self'; object-src 'none'; frame-ancestors 'none'; form-action 'self' https://wa.me; frame-src 'none'; media-src 'self'; img-src 'self' data: https:; style-src 'self' 'unsafe-inline'; script-src 'self' 'unsafe-inline'; font-src 'self' data:; connect-src 'self'`). Apenas quando `NODE_ENV !== "production"`, o Runtime libera `'unsafe-eval'` e `ws: wss:` para suportar HMR/Fast Refresh durante desenvolvimento e testes Playwright, nunca em produção.
3. **Observação de execução local no Windows sandbox:**
   Após a correção, `build:static` e `build:runtime` passaram dentro do sandbox (com eventuais retries no sandbox devido a `EPERM: operation not permitted, mkdir` transitório em pastas `.next/server/app/*.segments` no Windows). Scripts e suítes que abrem servidor HTTP local e realizam `fetch`/`Chrome` em `127.0.0.1`/`localhost` (`validate:static`, `validate:runtime`, `test:e2e`, `audit:accessibility`) e comandos de registry (`npm audit`) requerem `BypassSandbox: true` no Windows pela política de rede/loopback do sandbox.

---

## 5. Dependências alteradas e justificativas

### Fixação de versões em `package.json` (remoção de `"latest"`)
Sem atualizar pacotes indiscriminadamente, cada `"latest"` foi fixado na versão exata já presente no `package-lock.json` inicial:

| Pacote | Tipo | Antes | Depois | Justificativa |
|---|---|---|---|---|
| `next` | `dependencies` | `latest` | `16.4.6` | Reprodutibilidade do core Next.js |
| `react` | `dependencies` | `latest` | `19.3.1` | Reprodutibilidade do React |
| `react-dom` | `dependencies` | `latest` | `19.3.1` | Reprodutibilidade do React DOM |
| `@tailwindcss/postcss` | `devDependencies` | `latest` | `4.3.5` | Estabilidade do pipeline CSS/PostCSS |
| `tailwindcss` | `devDependencies` | `latest` | `4.3.5` | Estabilidade do Tailwind v4 |
| `typescript` | `devDependencies` | `latest` | `6.0.3` | Estabilidade do `tsc --noEmit` |
| `@types/node` | `devDependencies` | `latest` | `26.6.6` | Tipagem Node reprodutível |
| `@types/react` | `devDependencies` | `latest` | `19.3.0` | Tipagem React reprodutível |
| `@types/react-dom` | `devDependencies` | `latest` | `19.3.0` | Tipagem React DOM reprodutível |

Mantidas as declarações já versionadas (`@axe-core/playwright@^4.14.0`, `@playwright/test@^1.65.0`, `eslint@^9.39.5`, `eslint-config-next@^16.4.6`) e **zero** bibliotecas adicionadas ao projeto.

### Atualizações transitivas via `npm audit fix` (sem `--force`, sem `overrides`)
- `cross-spawn`: `7.0.6` → `7.1.2` (cadeia `eslint@^9.39.5 -> cross-spawn@^7.0.6`).
- `typescript-eslint` e subpacotes `@typescript-eslint/*`: `8.72.2` → `8.74.0` (cadeia `eslint-config-next@^16.4.6 -> typescript-eslint@^8.56.0`).
- `minimatch` (sob `@typescript-eslint/typescript-estree`): `10.2.6` → `11.0.10` (acompanhado de `brace-expansion` `5.0.12 -> 5.1.2` e `@isaacs/nonrecursive-glob-match@1.1.0`).
- `ignore` (sob `@typescript-eslint/eslint-plugin`): `7.0.14` → `7.0.17`.

Reprodutibilidade validada com `npm ci` (exit code `0`) e `npm ls --depth=0` sem dependências faltantes.

---

## 6. Vulnerabilidades antes e depois

| Métrica | Antes (baseline `HEAD`) | Depois (pós-`npm audit fix`) |
|---|---|---|
| `npm audit` — Críticas | **1** (`cross-spawn` 7.0.0–7.1.0: GHSA-ghv9-86vm-4v8m, GHSA-m6qr-m48x-3xhh, GHSA-w3gc-668g-rf8f) | **0** (`cross-spawn@7.1.2`) |
| `npm audit` — Altas | 0 | **0** |
| `npm audit` — Moderadas | **7** (`minimatch`, `@typescript-eslint/typescript-estree`, `parser`, `utils`, `type-utils`, `eslint-plugin`, `typescript-eslint`) | **0** |
| `npm audit` — Baixas / Info | 0 | **0** |
| **Total (`npm audit`)** | **8 vulnerabilidades** | **0 vulnerabilidades** |
| **Produção (`npm audit --omit=dev`)** | **0 vulnerabilidades** | **0 vulnerabilidades** |

---

## 7. Correções funcionais

1. **Sistema de conversão e analytics (`src/lib/analytics/events.ts`, `src/features/analytics/AnalyticsTestPanel.tsx`):**
   - `trackEvent` agora consulta `canTrackAnalytics()` combinando `conversionConfig.analytics` (`enabled`, `requiresConsent`) com overrides opcionais de teste e estado de consentimento (`setAnalyticsConsent`, `getAnalyticsConsent`, `options.hasConsent`).
   - Quando `enabled` é `false` (padrão) ou `requiresConsent` é `true` sem consentimento, `trackEvent` retorna `false` sem chamar o `adapter` e sem disparar `CustomEvent("web-template-analytics")`.
   - Filtro de privacidade preservado e ampliado para bloquear `email`, `phone`, `message`, `name`, `address`, `ip` (e variantes em português `nome`, `telefone`, `mensagem`, `endereco`, `endereço`) e valores não primitivos.
   - `AnalyticsTestPanel.tsx` agora informa explicitamente quando o evento foi bloqueado pela configuração/consentimento.
   - Criada suíte unitária em `tests/unit/analytics-events.test.mjs` (7 testes) integrada ao `scripts/validate-conversion.mjs`.

2. **Navegação nos Starter Kits (`src/starter-kits/types.ts`, `src/starter-kits/catalog.ts`, `src/starter-kits/StarterKitPage.tsx`, `scripts/validate-starter-kits.mjs`):**
   - Adicionado `id?: string` aos contratos de `StarterKitSection` e `contactAnchor?: string` a `StarterKitConfig`.
   - Definidos `id` explícitos nas seções dos 5 Starter Kits, corrigindo `#beneficios` no kit `landing` (`{ id: "beneficios", type: "features", ... }`), `#clinica`/`#especialidades`/`contactAnchor: "agendamento"` em `clinic`, `#perfil`/`#atuacao` em `professional` e `#visite` em `local-business`.
   - `scripts/validate-starter-kits.mjs` agora importa o catálogo e valida programaticamente que 100% dos links `#...` de `navigation`, `hero.actions` e `cta.action` possuem alvo correspondente.

3. **Indexação e `robots.txt` (`src/app/robots.ts`):**
   - Incluídos `/conversion` e `/starter-kits` (cobrindo `/starter-kits/landing` e demais kits) na lista de `disallow` junto com `/components`, `/design-system` e `/api/`.
   - Páginas comerciais legítimas (`/`) mantidas liberadas (`allow: "/"` quando `seoConfig.indexable === true`).

4. **Validadores parametrizados (`scripts/lib/site-config.mjs`, `scripts/validate-seo.mjs`, `scripts/validate-static.mjs`):**
   - Removidas strings hardcoded `"WEB TEMPLATE"` e `"https://www.example.com/"`.
   - `readProjectSiteConfig` lê `src/config/site.ts` com suporte a `NEXT_PUBLIC_SITE_URL`, `VALIDATE_SITE_URL` e `VALIDATE_SITE_NAME`, permitindo que `validate:seo` e `validate:static` funcionem tanto em projetos derivados com domínio/marca próprios quanto no template neutro sem domínio configurado.

5. **Validação de segurança e runtime (`scripts/validate-security.mjs`, `scripts/validate-runtime.mjs`):**
   - `validate:security` verifica a presença de `Content-Security-Policy`, todas as diretivas essenciais, ausência de `'unsafe-eval'` e wildcard `*`, e paridade exata entre `productionContentSecurityPolicy` e `public/.htaccess`.
   - `validate:runtime` passou a validar `content-security-policy` no HTTP response de `next start`.

---

## 8. Testes executados e resultados

| Comando | Ambiente | Resultado | Observação |
|---|---|---|---|
| `npm run validate:framework` | Sandbox | **PASSOU** (exit 0) | 10 skills base + 8 21st.dev + 9 Higgsfield, 11 workflows, 5 papéis, 5 MCPs |
| `npm run validate:design-system` | Sandbox | **PASSOU** (exit 0) | Tokens, componentes, 3 temas e bloqueio de produção |
| `npm run validate:components` | Sandbox | **PASSOU** (exit 0) | 12 componentes, Header client, seções Server |
| `npm run validate:conversion` | Sandbox | **PASSOU** (exit 0) | Incluiu `tests/unit/analytics-events.test.mjs`: **7/7 testes aprovados** |
| `npm run validate:starter-kits` | Sandbox | **PASSOU** (exit 0) | 5 contratos e integridade de todas as âncoras `#...` |
| `npm run validate:accessibility` | Sandbox | **PASSOU** (exit 0) | Validação estrutural WCAG |
| `npm run validate:security` | Sandbox | **PASSOU** (exit 0) | Headers, CSP coerente Runtime/Static, env, JSON-LD, WhatsApp e analytics |
| `npm run lint` | Sandbox | **PASSOU** (exit 0) | ESLint sem erros ou avisos |
| `npm run typecheck` | Sandbox | **PASSOU** (exit 0) | `tsc --noEmit` sem erros |
| `npm run test:e2e` | `BypassSandbox: true` | **PASSOU** (**12/12**, 11,5s) | 4 viewports em `/`, `/components`, `/conversion` (form + bloqueio analytics) e 5 Starter Kits (âncoras `#...`, incl. `#beneficios`); sandbox bloqueou loopback `:3100` |
| `npm run audit:accessibility` | `BypassSandbox: true` | **PASSOU** (**5/5**, 9,4s) | `axe-core` WCAG 2.2 AA sem violações em `/`, `/components`, `/conversion`, `/design-system` + detecção ativa |
| `npm run build:static` + `validate:seo` + `validate:static` (fixture `https://homolog.template-fixture.example`) | Sandbox (`build`/`seo`) + Bypass (`validate:static`) | **PASSOU** (exit 0) | Canonical, `sitemap.xml` e `robots.txt` validados dinamicamente com domínio de fixture |
| `npm run build:static` (final limpo) | Sandbox | **PASSOU** (exit 0) | Executado após limpeza de `.next` e `out` (1 retry por `EPERM` transitório em `mkdir`) |
| `npm run validate:seo` (final) | Sandbox | **PASSOU** (exit 0) | Validado sobre o `out/` final sem domínio fabricado |
| `npm run validate:static` (final) | `BypassSandbox: true` | **PASSOU** (exit 0) | HTTP 200 em `out/index.html`; `.htaccess` com CSP; laboratórios sem vazamento |
| `npm run build:runtime` (final limpo) | Sandbox | **PASSOU** (exit 0) | Executado após limpeza de `.next` |
| `npm run validate:runtime` (final) | `BypassSandbox: true` | **PASSOU** (exit 0) | HTTP 200, 6 headers de segurança incl. CSP sem `'unsafe-eval'`, SEO 200, laboratórios/kits 404 |
| `npm run validate:performance` | Sandbox | **PASSOU** (exit 0) | 604,9 KiB de chunks JS compilados (aviso informativo de orçamento estrutural) |
| `npm run audit:quality` | Sandbox | **PASSOU** (exit 0) | Performance + Acessibilidade + Segurança estruturais |
| `npm audit` / `npm audit --omit=dev` | `BypassSandbox: true` | **PASSOU** (exit 0) | `found 0 vulnerabilities` em ambos |
| `npm ls --depth=0` / `npm ls cross-spawn` | Sandbox | **PASSOU** (exit 0) | Árvore consistente; `cross-spawn@7.1.2` via `eslint@9.39.5` |

---

## 9. Evidências de builds novos

Todos os artefatos abaixo foram gerados do zero após remoção prévia de `.next/` e `out/`:

### Static Export (`npm run build:static`)
- **Rotas compiladas:** `/`, `/_not-found`, `/components`, `/conversion`, `/design-system`, `/robots.txt`, `/sitemap.xml`, `/starter-kits`, `/starter-kits/[kit]` (`institutional`, `landing`, `clinic`, `professional`, `local-business`).
- **Artefatos gerados em `out/`:**
  - `out/index.html` — `9607` bytes — `06/12/2026 01:47:43`
  - `out/robots.txt` — `133` bytes — `06/12/2026 01:47:43`
  - `out/sitemap.xml` — `110` bytes — `06/12/2026 01:47:43`
  - `out/.htaccess` — `705` bytes — `06/12/2026 01:35:29`
- **Conteúdo verificado de `robots.txt` (teste com fixture):** `Allow: /`, `Disallow: /components`, `Disallow: /design-system`, `Disallow: /conversion`, `Disallow: /starter-kits`, `Disallow: /api/`, `Sitemap: https://homolog.template-fixture.example/sitemap.xml`.

### Next.js Runtime (`npm run build:runtime`)
- **Artefato gerado em `.next/`:**
  - `.next/BUILD_ID` — `21` bytes (`vkEBJlROkdxyi5CdYV7X6`) — `06/12/2026 01:48:40`
- **Validação HTTP em execução (`next start -p 4174`):**
  - `/` respondeu `HTTP 200` com `x-content-type-options`, `referrer-policy`, `permissions-policy`, `x-frame-options`, `strict-transport-security` e `content-security-policy` (sem `'unsafe-eval'`).
  - `/sitemap.xml` e `/robots.txt` responderam `HTTP 200`.
  - `/design-system`, `/components`, `/conversion`, `/starter-kits` e os 5 `/starter-kits/*` responderam `HTTP 404`.

---

## 10. Riscos residuais

1. **Bloqueio de loopback/EPERM no Windows sandbox:** `validate:static`, `validate:runtime`, `test:e2e` e `audit:accessibility` requerem execução fora do sandbox para bind/conexão em `127.0.0.1`/`localhost`; builds limpos no sandbox podem ocasionalmente exigir nova tentativa devido a `EPERM` transitório em `mkdir` no Windows.
2. **Orçamento total de JS compilado (604,9 KiB):** Reportado como aviso médio informativo por `validate:performance` por somar todos os chunks em `.next/static/chunks` (incluindo rotas internas de desenvolvimento). O monitoramento por rota em produção deve ser feito na Sprint T2 com Lighthouse CI.
3. **Atualizações futuras de Node.js:** A opção `turbopackPluginRuntimeStrategy: "workerThreads"` possui fallback automático para `childProcesses` no Next.js caso o projeto seja executado em Node.js `>= 24.13.1` (conforme `config-shared.d.ts`).
4. **CSP em projetos derivados:** Caso futuros projetos integrem Google Analytics, vídeos externos (YouTube/Vimeo) ou formulários terceiros, as origens deverão ser adicionadas explicitamente em `securityCspOrigins` (`src/config/security.ts`) e espelhadas em `public/.htaccess`.
5. **ESLint v9 EOL:** `npm ci` exibiu aviso de descontinuação do `eslint@9.39.5`; mantido deliberadamente nesta sprint para não forçar atualização major incompatível com `eslint-config-next@^16.4.6`.

---

## 11. Arquivos modificados e adicionados

### Modificados
- `next.config.ts`
- `next-env.d.ts` *(atualizado automaticamente pelo `next build` para `.next/types/*`)*
- `package.json`
- `package-lock.json`
- `public/.htaccess`
- `src/app/robots.ts`
- `src/config/security.ts`
- `src/features/analytics/AnalyticsTestPanel.tsx`
- `src/lib/analytics/events.ts`
- `src/starter-kits/StarterKitPage.tsx`
- `src/starter-kits/catalog.ts`
- `src/starter-kits/types.ts`
- `scripts/validate-conversion.mjs`
- `scripts/validate-runtime.mjs`
- `scripts/validate-security.mjs`
- `scripts/validate-seo.mjs`
- `scripts/validate-starter-kits.mjs`
- `scripts/validate-static.mjs`
- `tests/e2e/site.spec.ts`
- `docs/security/HEADERS.md`
- `docs/architecture/ARCHITECTURE_DECISIONS.md`
- `PROJECT_STATUS.md`
- `WEB_TEMPLATE_FINAL_AUDIT.md`

### Adicionados
- `scripts/lib/site-config.mjs`
- `tests/unit/analytics-events.test.mjs`
- `SPRINT_T1_COMPLETION_REPORT.md`

---

## 12. Estado final do Git

- **Branch:** `main`
- **HEAD:** `d069710e668ccf26b3730e1da7d4c3d133efb7a1`
- **Working tree:** alterações não commitadas restritas aos arquivos listados na Seção 11 (nenhuma alteração em `.agents/`, `.opencode/` ou skills).

---

## 13. Recomendação para Sprint T2

Com a base técnica estabilizada, recomenda-se para a **Sprint T2**:
1. Definir briefing comercial, público-alvo, oferta, copy aprovada e identidade visual específica da landing page alvo (sem modificar o núcleo neutro de forma destrutiva).
2. Configurar `src/config/site.ts`, `src/config/seo.ts`, `src/config/conversion.ts` e origens autorizadas na CSP (caso haja embeds de vídeo ou analytics com consentimento).
3. Executar auditoria completa de **Core Web Vitals / Lighthouse CI** (`npm run audit:lighthouse`), além de inspeção visual responsiva e checklist manual de acessibilidade sobre a experiência real construída.

*Aguardando aprovação explícita do usuário antes de iniciar a Sprint T2.*
