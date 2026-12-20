# Validação e publicação

Use `npm run validate:starter-kits` para verificar os cinco contratos, a
composição compartilhada, conversão e proteção de produção. Depois execute os
validadores W3–W7 e os dois builds.

Os demos `/starter-kits` e `/starter-kits/[kit]` chamam `notFound()` em produção,
não devem entrar no sitemap e são verificados como HTTP 404 no Runtime e sem
conteúdo no Static Export.
