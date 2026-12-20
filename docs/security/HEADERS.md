# Security Headers e Content Security Policy (CSP)

Runtime aplica `X-Content-Type-Options`, `Referrer-Policy`, `Permissions-Policy`,
`X-Frame-Options`, `Strict-Transport-Security` e `Content-Security-Policy` em
`next.config.ts` a partir de `src/config/security.ts`.

Static Export não possui servidor Next.js; `public/.htaccess` fornece os mesmos
headers e a mesma política CSP de produção para Apache/Hostinger/HostGator. Vercel
ou proxies reversos devem espelhar exatamente esses headers.

## Política padrão (produção)

Ambos os perfis utilizam a mesma base conservadora:

- `default-src 'self'`
- `base-uri 'self'`
- `object-src 'none'`
- `frame-ancestors 'none'`
- `form-action 'self' https://wa.me`
- `frame-src 'none'`
- `media-src 'self'`
- `img-src 'self' data: https:`
- `style-src 'self' 'unsafe-inline'`
- `script-src 'self' 'unsafe-inline'`
- `font-src 'self' data:`
- `connect-src 'self'`

Em desenvolvimento local (`NODE_ENV !== "production"`), o Runtime acrescenta
apenas `'unsafe-eval'` em `script-src` e `ws: wss:` em `connect-src` para suporte
ao Fast Refresh/HMR do Next.js, sem alterar a política emitida em produção.

## Como projetos derivados devem adicionar origens autorizadas

1. Edite `securityCspOrigins` em `src/config/security.ts` e adicione somente os
   domínios exatos necessários:
   - **Formulários externos / WhatsApp:** `formAction` (ex.: endpoint de formulário aprovado).
   - **Analytics autorizado:** `scriptSrc`, `connectSrc` e, se aplicável, `imgSrc` apenas com os domínios do provedor após consentimento.
   - **Vídeos e embeds externos (YouTube, Vimeo, Mapas):** `frameSrc` (ex.: `https://www.youtube-nocookie.com`, `https://player.vimeo.com`) e, se necessário, `mediaSrc`.
   - **Fontes e estilos externos:** `fontSrc` e `styleSrc`.
2. Espelhe exatamente as mesmas origens na diretiva `Content-Security-Policy` em
   `public/.htaccess` para preservar paridade no Static Export.
3. Nunca adicione wildcards (`*`), esquemas `http:` inseguros ou `'unsafe-eval'` em produção.
4. Execute `npm run validate:security`, `npm run build:runtime` + `npm run validate:runtime`
   e `npm run build:static` + `npm run validate:static`.

HSTS (`Strict-Transport-Security`) só deve ser usado quando o domínio estiver integralmente em HTTPS.
