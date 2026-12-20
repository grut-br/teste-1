# Auditoria final — WEB TEMPLATE

## Escopo

Auditoria integrada das entregas W0–W8, comparando implementação, scripts,
documentação, arquitetura de publicação, cinco Starter Kits e limitações de
homologação.

## Estado arquitetural

- Next.js App Router, TypeScript strict e Server Components como padrão.
- Static Export prioritário, Runtime alternativo.
- Configuração em `src/config/`, conteúdo em `src/content/`, componentes em
  `src/components/`, recursos de conversão em `src/features/` e bibliotecas em
  `src/lib/`.
- SEO centralizado em `src/config/seo.ts`/`src/lib/seo/`.
- Conversão sem backend em `src/config/conversion.ts` e `src/lib/conversion/`.
- Segurança por `next.config.ts` no Runtime e `public/.htaccess` no Static
  Export.
- Starter Kits em catálogo único, sem monorepo ou duplicação de aplicações.

## Matriz dos Starter Kits

| Kit | Composição | Tema demonstrado | Conversão | Status estrutural |
|---|---|---|---|---|
| Institucional | Hero, contexto, serviços, stats, CTA | Editorial | CTA + formulário | Aprovado |
| Landing Page | Hero, benefícios, processo, FAQ, CTA | Technology | CTA + formulário | Aprovado |
| Clínica | Hero, clínica, especialidades, processo, agendamento | Clinic | CTA + agendamento | Aprovado |
| Profissional liberal | Hero autoral, perfil, atuação, FAQ, CTA | Editorial | CTA + contato | Aprovado |
| Negócio local | Hero, serviços, galeria, visita, CTA | Technology | CTA + contato | Aprovado |

Todos usam `StarterKitPage`, contratos W4, SEO W5, conversão W6 e hardening W7.
Os dados são fictícios e marcados como demonstração.

## Gate visual e performance real

Não há Chromium, Chrome, Edge, Playwright, Lighthouse, axe ou pa11y disponível.
Não foram simulados testes visuais, leitores de tela ou Core Web Vitals.

Permanecem pendentes: 390/768/1440 px, zoom 200%, teclado, contraste,
reduced motion, leitor de tela e medições de LCP/INP/CLS. O procedimento está em
`docs/accessibility/MANUAL_CHECKLIST.md`, `docs/performance/CORE_WEB_VITALS.md`
e `docs/TROUBLESHOOTING.md`.

O validador estrutural reportou aproximadamente 603,5 KiB de chunks compilados
após os demos. Isso não foi tratado como JavaScript inicial de uma rota.

## Segurança e dependências

- Headers Runtime verificados: nosniff, referrer policy, permissions policy,
  X-Frame-Options e HSTS.
- `.htaccess` está presente no artefato Static Export e contém headers/CSP.
- JSON-LD, WhatsApp e eventos analytics têm controles estruturais.
- `npm audit --omit=dev`: 0 vulnerabilidades.
- `npm audit`: 7 moderadas transitivas na cadeia de tooling
  `eslint-config-next` → `typescript-eslint` → `minimatch`.
- Nenhum override ou atualização forçada foi aplicado.

## Publicação

- Static Export: `out/`, compatível com upload tradicional e `.htaccess` Apache.
- Runtime: `build:runtime` + `next start`, com headers no Next.js.
- Vercel: Runtime documentado, mas não homologado externamente.
- Hostinger/HostGator: Static Export documentado, mas não homologado externamente.

## Conclusão

O WEB TEMPLATE está **pronto para iniciar projetos comerciais com validação
manual complementar**. Está tecnicamente estável nos testes locais e não possui
bloqueadores estruturais conhecidos, mas não está certificado visualmente, não
tem Core Web Vitals medidos e não possui homologação externa de provedor.

---

## Atualização pós-Sprint T1 — Technical Stabilization (2026-12-06)

As lacunas técnicas identificadas após a W9 e tratadas na Sprint T1 foram resolvidas e revalidadas sobre artefatos novos de `Static Export` e `Runtime`:

- **Builds estabilizados:** `next.config.ts` passou a configurar `experimental.turbopackPluginRuntimeStrategy: "workerThreads"`, eliminando a falha `TurbopackInternalError` em `src/styles/globals.css` durante o processamento de `@tailwindcss/postcss` em ambientes Windows com restrição de socket IPC em subprocessos.
- **Dependências e vulnerabilidades:** Versões principais antes marcadas como `"latest"` foram fixadas em `package.json`; a vulnerabilidade crítica em `cross-spawn` (`7.0.6 -> 7.1.2`) e as 7 moderadas transitivas (`typescript-eslint` / `minimatch`) foram sanadas via `npm audit fix` (sem `--force` nem `overrides`), resultando em `0` vulnerabilidades em `npm audit` e `npm audit --omit=dev`.
- **Segurança (CSP):** `src/config/security.ts` e `public/.htaccess` passaram a emitir política CSP coerente nos perfis Runtime e Static Export (`frame-src 'none'`, `media-src 'self'`, `form-action 'self' https://wa.me`), com validação automática em `validate:security` e `validate:runtime`.
- **Conversão e Navegação:** `src/lib/analytics/events.ts` passou a respeitar `conversionConfig.analytics.enabled` e `requiresConsent` (com 7 testes unitários e validação E2E); a âncora `#beneficios` do Starter Kit `landing` e demais âncoras dos 5 kits foram corrigidas; `src/app/robots.ts` passou a bloquear `/conversion` e `/starter-kits`; `validate-seo.mjs` e `validate-static.mjs` deixaram de depender de marca e domínio hardcoded.
- **Validação em navegador real:** `npm run test:e2e` (12/12) e `npm run audit:accessibility` (5/5 via `@axe-core/playwright`) executados e aprovados nesta sprint; homologação de deploy externo e Lighthouse em domínio real permanecem etapas externas de projeto.
