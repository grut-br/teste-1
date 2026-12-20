# Troubleshooting

## Build Static falha em sitemap/robots

Confirme `BUILD_PROFILE=static` via `npm run build:static` e que as Metadata
Routes mantêm `dynamic = "force-static"`.

## Demos aparecem no Runtime

Verifique `NODE_ENV=production`, `notFound()` nas rotas internas e execute
`npm run validate:runtime`. Demos não devem entrar em `seoConfig.pages`.

## Canonical ou sitemap sem domínio

Configure `NEXT_PUBLIC_SITE_URL` no build. O valor vazio é intencionalmente
seguro e não fabrica domínio.

## Headers ausentes no Static Export

Confirme que `.htaccess` foi copiado para `out/` e que Apache/mod_headers está
habilitado. Em Vercel, configure headers equivalentes no provedor.

## Formulário não abre WhatsApp

Configure número internacional em `NEXT_PUBLIC_WHATSAPP_NUMBER` ou na
configuração de conversão. O template não confirma envio nem mantém backend.

## Auditoria visual e Web Vitals

Os validadores estruturais não substituem navegador. Execute o checklist manual
em 390/768/1440 px, zoom 200%, teclado, contraste, reduced motion e leitor de
tela; meça LCP, INP e CLS em uma rota representativa.
