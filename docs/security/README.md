# Segurança

O projeto é principalmente estático. Segurança deve ser aplicada sem adicionar
backend: reduzir superfície, não versionar segredos, escapar dados inseridos,
limitar entradas e configurar headers no ambiente de publicação.

`npm run validate:security` verifica os controles estruturais do template.
