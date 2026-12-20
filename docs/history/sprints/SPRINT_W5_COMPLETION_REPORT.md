# Relatório de conclusão — Sprint W5

## 1. Resumo executivo

O SEO Engine foi implementado como infraestrutura central para Metadata API,
canonical, sitemap, robots, Open Graph, Twitter/X, JSON-LD e SEO local opcional.
O código funciona nos perfis Static Export e Next.js Runtime sem backend,
analytics ou CMS.

## 2. Arquitetura e contratos

- `src/config/seo.ts`: configuração SEO central e tipos de negócio, endereço e
  páginas indexáveis.
- `src/lib/seo/canonical.ts`: validação de domínio e normalização de caminhos.
- `src/lib/seo/metadata.ts`: metadata global e overrides por página.
- `src/lib/seo/jsonld.ts`: geradores Organization, LocalBusiness, Service,
  WebSite e BreadcrumbList.
- `src/components/seo/StructuredData.tsx`: inserção segura de JSON-LD.
- `src/app/sitemap.ts`: sitemap filtrado por páginas indexáveis.
- `src/app/robots.ts`: regras de rastreamento e referência ao sitemap.

O domínio real vem de `NEXT_PUBLIC_SITE_URL` ou `siteConfig.url`. Sem valor
válido, o sistema não inventa canonical ou URL absoluta; sitemap e robots ainda
são gerados de forma segura.

## 3. Funcionalidades implementadas

- Metadata API global e por página.
- Title, description, robots, canonical, locale e alternates.
- Open Graph e Twitter/X Cards.
- Sitemap com URLs absolutas apenas quando o domínio está configurado.
- Robots com bloqueio de `/components`, `/design-system` e `/api/`.
- JSON-LD sanitizado contra inserção de `<`.
- Suporte opcional a Organization, LocalBusiness, ProfessionalService,
  MedicalBusiness, Physician, Service, WebSite e BreadcrumbList.
- SEO local com endereço, telefone, horários, área atendida e coordenadas
  opcionais.
- Páginas de desenvolvimento excluídas do sitemap.

## 4. Documentação

Criada em `docs/seo/`:

- `README.md`
- `METADATA.md`
- `SITEMAP_ROBOTS.md`
- `ON_PAGE.md`
- `LOCAL.md`
- `STRUCTURED_DATA.md`
- `SOCIAL.md`
- `MONITORING.md`
- `AUDIT.md`
- `PUBLISHING_CHECKLIST.md`

O workflow `seo-audit` e a skill SEO Engineering foram atualizados para usar o
SEO Engine existente e solicitar dados ausentes em vez de inventá-los.

## 5. Static Export e Runtime

Metadata Routes usam `dynamic = "force-static"`, exigido pelo Next.js 16 para o
Static Export. No Static Export, os arquivos `sitemap.xml` e `robots.txt` são
gerados em `out/`. No Runtime, os mesmos endpoints respondem HTTP 200 por
`next start`. Ambos preservam o bloqueio dos showcases.

## 6. Auditoria automatizada

`npm run validate:seo` verifica um build com domínio de fixture e confirma:

- title e description no HTML.
- canonical absoluto.
- JSON-LD parseável.
- sitemap com URL absoluta.
- exclusão de rotas internas.
- robots com bloqueios e referência ao sitemap.

Os validadores `validate:static` e `validate:runtime` também verificam os dois
perfis e a proteção das rotas internas.

## 7. Testes executados

| Comando | Resultado |
|---|---|
| `npm run validate:framework` | Aprovado |
| `npm run validate:design-system` | Aprovado |
| `npm run validate:components` | Aprovado |
| `npm run lint` | Aprovado |
| `npm run typecheck` | Aprovado |
| `npm run build:static` | Aprovado com domínio fixture |
| `npm run validate:static` | Aprovado; HTTP 200 e showcases sem conteúdo |
| `npm run validate:seo` | Aprovado; metadata, canonical, JSON-LD, sitemap e robots |
| `npm run build:runtime` | Aprovado com domínio fixture |
| `npm run validate:runtime` | Aprovado; SEO HTTP 200 e showcases HTTP 404 |
| `npm audit --omit=dev` | 0 vulnerabilidades |

Também foi validado build sem domínio real: não são geradas URLs de cliente
inventadas.

## 8. Dependências e segurança

Nenhuma dependência foi adicionada. As 7 vulnerabilidades moderadas transitivas
de desenvolvimento (`typescript-eslint`/`minimatch`) permanecem registradas; não
foram executadas atualizações forçadas.

## 9. Limitações e riscos

- SEO técnico não garante ranking; conteúdo, autoridade, concorrência e fatores
  externos continuam determinantes.
- Não há integração com Search Console, GA4 ou Bing nesta sprint.
- Não há navegador automatizado para inspeção visual; pendência visual W3/W4
  permanece registrada.
- Validação real em domínio, HTTPS e ferramentas de busca ainda depende de
  homologação externa.

## 10. Recomendação para W6

Adicionar conteúdo, CTAs, WhatsApp e formulários usando os pontos de integração
existentes, mantendo identificadores de analytics opcionais e sem acoplar
conversão ao SEO Engine.
