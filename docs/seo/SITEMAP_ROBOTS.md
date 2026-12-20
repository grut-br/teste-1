# Sitemap e robots

`src/app/sitemap.ts` e `src/app/robots.ts` usam Metadata Routes nativas e
`dynamic = "force-static"`, requisito do Next.js 16 para Static Export.

O sitemap lista somente `seoConfig.pages` com `indexable !== false` e URLs
absolutas. Rotas de desenvolvimento (`/components`, `/design-system`) e API são
barradas em robots e nunca entram no sitemap. Robots não substitui `noindex`.
