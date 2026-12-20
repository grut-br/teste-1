# SEO Engine

O SEO Engine é uma infraestrutura transversal em `src/config/seo.ts`,
`src/lib/seo/` e `src/app/sitemap.ts`/`robots.ts`. Ele não gera copy nem exige
CMS, backend ou analytics.

Defina `NEXT_PUBLIC_SITE_URL` no ambiente de build ou `siteConfig.url` para o
domínio real. O valor vazio é seguro: não gera canonical absoluto nem URLs
inventadas. Configure nome, descrição, logo, imagem social, perfis e dados de
negócio sem preencher dados de cliente sem fonte aprovada.
