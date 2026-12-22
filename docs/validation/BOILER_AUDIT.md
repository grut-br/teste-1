# BOILER AUDIT — Auditoria Técnica do WEB TEMPLATE

**Data:** 2026-12-20  
**Escopo:** Fase 1 da `WEB BOILER — FULL VALIDATION SPRINT 01`  
**Repositório auditado:** `c:\Users\lucas\Projetos\teste-1` (cópia isolada de validação)

---

## 1. Isolamento do Experimento e Estado Inicial do Git

| Item | Valor Registrado |
|---|---|
| Caminho local | `c:\Users\lucas\Projetos\teste-1` |
| Remote `origin` | `https://github.com/grut-br/teste-1` |
| Branch ativa | `main` (`origin/main`) |
| HEAD | `505f425d21b63d60d9df37bfbce0a52fb3349700` (`Initial commit`) |
| Working tree inicial | Limpo (`nothing to commit, working tree clean`) |
| Repositório original | Não localizado/não acessado localmente; permanece 100% intacto e fora do workspace |
| Transporte de arquivos | Nenhum arquivo da landing page anterior é transportado para este projeto |

> **Observação ambiental:** no início da auditoria, `node_modules/` não existia nesta cópia recém-clonada (`Test-Path node_modules -> False`), com `package-lock.json` presente. Ambiente local: **Node.js `v24.11.1`** e **npm `11.6.2`**.

---

## 2. Stack e Versões Efetivamente Configuradas

Fonte: [`package.json`](../../package.json)

### Dependências de Produção
- `next`: `16.4.6` (App Router, Static Export e Runtime)
- `react`: `19.3.1`
- `react-dom`: `19.3.1`

### Dependências de Desenvolvimento
- `tailwindcss`: `4.3.5` + `@tailwindcss/postcss`: `4.3.5`
- `typescript`: `6.0.3`
- `eslint`: `^9.39.5` + `eslint-config-next`: `^16.4.6`
- `@playwright/test`: `^1.65.0`
- `@axe-core/playwright`: `^4.14.0`
- `@types/node`: `26.6.6`, `@types/react`: `19.3.0`, `@types/react-dom`: `19.3.0`

**Característica notável:** o boilerplate **não** traz bibliotecas de UI externas, ícones de terceiros, bibliotecas de animação (`gsap`/`motion`/`rive`), nem ORM/backend. Tudo é construído sobre React 19, CSS semântico + Tailwind v4 e utilitários nativos.

---

## 3. Estrutura de Diretórios Real

```text
src/
├── app/                      # Next.js App Router (rotas e endpoints SEO)
│   ├── layout.tsx            # RootLayout (html lang="pt-BR", data-theme, JSON-LD global)
│   ├── page.tsx              # Página inicial (/)
│   ├── robots.ts             # Gerador estático de robots.txt (force-static)
│   ├── sitemap.ts            # Gerador estático de sitemap.xml (force-static)
│   ├── components/page.tsx   # Showcase interno (bloqueado em produção)
│   ├── conversion/page.tsx   # Showcase interno (bloqueado em produção)
│   ├── design-system/page.tsx# Laboratório de temas (bloqueado em produção)
│   └── starter-kits/         # Demos internas (bloqueadas em produção)
│       ├── page.tsx
│       └── [kit]/page.tsx
├── components/
│   ├── layout/               # Header (Client), Footer (Server), Breadcrumb (Server)
│   ├── sections/             # Seções reutilizáveis Server Components (10 arquivos)
│   ├── seo/                  # StructuredData (JSON-LD com escape seguro)
│   └── ui/                   # Primitivas do Design System (8 arquivos)
├── config/                   # Configurações centrais tipadas (5 arquivos)
│   ├── site.ts               # Nome, URL, locale, perfil, visualTheme, contato
│   ├── visual.ts             # Catálogo tipado das 3 identidades (clinic/editorial/technology)
│   ├── seo.ts                # Domínio, business schema, pages indexáveis
│   ├── conversion.ts         # WhatsApp, intents, maxMessageLength, analytics flag
│   └── security.ts           # CSP unificada (dev/prod) e runtimeSecurityHeaders
├── content/                  # Conteúdo local separado da apresentação
│   ├── types.ts              # Contrato SiteContent
│   └── site.ts               # Instância local configurável
├── features/                 # Funcionalidades com estado/conversão
│   ├── analytics/            # AnalyticsTestPanel
│   ├── contact/              # ContactForm (Client), ContactLinks
│   ├── conversion/           # TrackedLink
│   └── whatsapp/             # WhatsAppButton
├── lib/                      # Utilitários puros e engines
│   ├── analytics/events.ts   # trackEvent com filtro PII
│   ├── conversion/           # validation.ts e whatsapp.ts
│   ├── seo/                  # canonical.ts, jsonld.ts, metadata.ts
│   └── utils/cx.ts           # Concatenação condicional de classes
├── starter-kits/             # Catálogo tipado de 5 kits + compositor StarterKitPage
├── styles/
│   └── globals.css           # Tailwind v4 + tokens primitivos/semânticos + 3 temas + classes ds-*/site-*
└── types/
    ├── conversion.ts         # Tipos de formulário e conversão
    └── sections.ts           # Contratos ActionLink, HeroContent, FeatureItem, StepItem, etc.

public/
└── .htaccess                 # Headers de segurança Apache/Static Export (CSP sincronizada)

scripts/                      # 16 scripts (build.mjs + validadores + audit-lighthouse + inspect-responsiveness)
tests/                        # e2e/, accessibility/ (axe-core), unit/
```

**Ausências confirmadas na estrutura:**
- Não há Route Groups (`(marketing)`, `(app)`).
- Não há `app/api/` nem backend.
- Não há pasta `src/assets/` nem `public/favicon.ico` (lacuna registrada em `PROJECT_STATUS.md`).
- Não há `components.json` (não utiliza shadcn/ui).

---

## 4. Arquitetura e Padrões Obrigatórios

### 4.1 App Router, Server vs Client Components
- **Server Components por padrão:** `src/app/layout.tsx`, `src/app/page.tsx` e **todas** as seções em `src/components/sections/` não usam `"use client"` (o validador `scripts/validate-components.mjs` inclusive **reprova** se `Hero`, `FeatureGrid`, `FAQSection` ou `CTASection` ganharem `"use client"`).
- **Client Components estritos:** apenas quando há estado/evento interativo no cliente — hoje restrito a `Header.tsx` (menu mobile acessível), `ContactForm.tsx` (estado/validação de formulário), `TrackedLink`, `AnalyticsTestPanel`, etc.
- **Rotas internas protegidas:** `/design-system`, `/components`, `/conversion`, `/starter-kits` retornam `notFound()` quando `NODE_ENV === "production"` e constam em `Disallow` no `src/app/robots.ts`.

### 4.2 Design System e Tokens (`src/styles/globals.css` + `src/config/visual.ts`)
- Camada 1 — **Tokens primitivos** (`--primitive-*`, `--font-*`, `--space-1..8`, `--radius-sm/md/lg`, `--shadow-*`, `--duration-*`, `--ease-standard`, `--breakpoint-tablet: 48rem`, `--breakpoint-desktop: 72rem`).
- Camada 2 — **Tokens semânticos** (`--color-background`, `--color-foreground`, `--color-surface`, `--color-surface-raised`, `--color-primary`, `--color-primary-contrast`, `--color-secondary`, `--color-secondary-contrast`, `--color-accent`, `--color-on-accent`, `--color-muted`, `--color-border`, `--color-focus-ring`, `--color-success`, `--color-warning`, `--color-error`, `--font-heading`, `--font-body`, `--type-display/h1/h2/h3/body/small`, `--content-max`, `--content-reading`, `--section-gap`, `--component-radius`).
- Camada 3 — **Temas via `data-theme`**: `clinic` (padrão em `:root`), `editorial` (`[data-theme="editorial"]`) e `technology` (`[data-theme="technology"]`).
- **Primitivas UI (`src/components/ui/`):** `Badge`, `Button`, `Container`, `Heading`, `Stack`, `StyledLink`, `Surface`, `Text`.
- **Regras de CSS:** `globals.css` tem **495 linhas** bem organizadas e importa Tailwind v4 (`@import "tailwindcss";`). Não há `tailwind.config.js` (usa config CSS-first do Tailwind v4 via `@tailwindcss/postcss`).

### 4.3 Configuração Next.js, TypeScript e ESLint
- **`next.config.ts`:**
  - `experimental.turbopackPluginRuntimeStrategy: "workerThreads"` (estabilização Windows).
  - Quando `BUILD_PROFILE=static`: `output: "export"` e `images: { unoptimized: true }`.
  - Quando `BUILD_PROFILE=runtime`: aplica `runtimeSecurityHeaders` em `/(.*)`.
- **`tsconfig.json`:** `strict: true`, `allowJs: false`, `moduleResolution: "bundler"`, `jsx: "react-jsx"`, path alias `@/* -> ./src/*`.
- **`eslint.config.mjs`:** flat config com `eslint-config-next/core-web-vitals` e `eslint-config-next/typescript`.

### 4.4 SEO, Segurança e Conversão
- **SEO:** centralizado em `src/config/seo.ts` e `src/lib/seo/{metadata,canonical,jsonld}.ts`. `robots.ts` e `sitemap.ts` têm `export const dynamic = "force-static"`. JSON-LD escapa `<` como `\u003c` em `StructuredData.tsx`.
- **Domínio não fabricado:** quando `siteConfig.url` e `NEXT_PUBLIC_SITE_URL` estão vazios, `canonical` e `sitemap` não inventam `example.com`.
- **Segurança:** CSP unificada entre `src/config/security.ts` (`productionContentSecurityPolicy`) e `public/.htaccess` (validado byte-a-byte por `scripts/validate-security.mjs`). Sem `'unsafe-eval'` nem `*` em produção. `form-action 'self' https://wa.me`, `frame-src 'none'`, `media-src 'self'`.
- **Conversão:** `ContactForm.tsx` usa `validateContactForm` (`src/lib/conversion/validation.ts`), `createWhatsAppUrl` (`src/lib/conversion/whatsapp.ts`) e `trackEvent` (`src/lib/analytics/events.ts`, que filtra PII e respeita `conversionConfig.analytics.enabled`).

### 4.5 Acessibilidade, Responsividade e Movimento
- `focus-visible` global com `outline` + `--shadow-focus`.
- `@media (prefers-reduced-motion: reduce)` desativa scroll suave e reduz transições/animações a `0.01ms`.
- `Header` mobile acessível com `aria-expanded`, `aria-controls="primary-navigation"` e `sr-only`.
- `ContactForm` com `useId()`, `aria-invalid`, `aria-describedby`, `role="alert"` nos erros e `role="status" aria-live="polite"` no status.
- Breakpoints principais em `globals.css`: `48rem` (`768px`) e `min-width: 20rem` (`320px`).

### 4.6 Fontes e Imagens
- **Fontes:** atualmente usa pilhas de sistema (`Trebuchet MS`, `Georgia`, `Courier New`) sem `next/font` — zero latência e zero risco de falha de rede em Static Export.
- **Imagens:** `images: { unoptimized: true }` no perfil estático. Não há ativos fotográficos em `public/`.

---

## 5. Scripts Reais Disponíveis no Boiler

| Categoria | Scripts |
|---|---|
| Desenvolvimento / Build | `dev`, `build`, `build:static`, `build:runtime`, `start` |
| Qualidade estática | `lint`, `typecheck` |
| Validadores de contrato | `validate:framework`, `validate:design-system`, `validate:components`, `validate:seo`, `validate:conversion`, `validate:starter-kits`, `validate:performance`, `validate:accessibility`, `validate:security`, `validate:static`, `validate:runtime` |
| Testes e auditorias | `test:e2e`, `audit:accessibility` (axe-core), `audit:lighthouse`, `audit:quality` |

---

## 6. Como Uma Página Deve Ser Construída Corretamente Neste Boiler

1. **Rota:** criar ou atualizar em `src/app/` (ex.: `src/app/page.tsx`) exportando `metadata` via `createPageMetadata({ path, title, description, ... })`.
2. **Conteúdo e dados:** manter dados e textos fora do JSX em `src/content/` (ex.: arquivo específico tipado como `src/content/<feature>.ts`) sem acoplar copy de negócio diretamente em `components/ui/`.
3. **Configurações globais:** atualizar apenas `src/config/site.ts`, `src/config/seo.ts`, `src/config/conversion.ts` (e `security.ts` + `.htaccess` se novas origens externas forem necessárias).
4. **Componentes:**
   - Reutilizar primitivas de `src/components/ui/` (`Container`, `Stack`, `Heading`, `Text`, `Badge`, `Button`, `Surface`, `StyledLink`).
   - Reutilizar ou estender `src/components/layout/` (`Header`, `Footer`) e `src/components/sections/` (mantendo seções puras como **Server Components**).
   - Criar novos componentes de seção específicos da landing page dentro de `src/components/sections/` (ou subpasta organizada seguindo a convenção real do projeto) e componentes interativos com `"use client"` apenas quando exigirem estado/eventos (em `src/features/` ou componentes folha isolados).
5. **Estilos:** consumir exclusivamente os tokens semânticos (`--color-*`, `--space-*`, `--font-*`, `--type-*`, `--component-radius`) e evitar criar um design system paralelo ou um CSS monolítico gigante.
6. **Segurança e CSP:** manter `src/config/security.ts` e `public/.htaccess` sincronizados; evitar dependências e origens externas desnecessárias.
7. **Compatibilidade Static Export:** garantir que `npm run build:static` e `npm run validate:static` passem sem APIs exclusivas de servidor.
8. **Qualidade:** preservar os 3 temas (`clinic`, `editorial`, `technology`), manter bloqueio de produção nas rotas internas e não quebrar nenhum validador `validate:*`.

---

## 7. Lacunas e Pontos de Atenção Pré-existentes na Fundação

1. **`public/favicon.ico` ausente:** pode gerar `404` no console e penalizar Lighthouse Best Practices (já documentado em `PROJECT_STATUS.md`).
2. **Botão do Header no modo `sm`:** `min-height: 2.25rem` (36px), abaixo de 44px para toque confortável (pendência P2 documentada em `PROJECT_STATUS.md`).
3. **`node_modules/` não instalado no clone:** requer `npm ci` antes de `lint`, `typecheck`, builds e Playwright.
4. **CSP estrita e sem fontes externas:** se usar fontes Google ou CDNs externos, exigirá atualização sincronizada em `security.ts` e `.htaccess`. A alternativa mais limpa e fiel ao boiler é usar pilhas locais ou `next/font` auto-hospedado.
5. **Sem máscara de telefone nativa** em `src/lib/conversion/validation.ts` / `ContactForm.tsx`: apenas validação regex (`/^[+\d\s().-]{7,20}$/`).
6. **Sem componente de marquee, carrossel ou modal nativo** em `src/components/`: precisarão ser criados de forma enxuta, acessível e compatível com `prefers-reduced-motion` seguindo a arquitetura real do boiler.
