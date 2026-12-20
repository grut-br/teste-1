# Dependências

W7 confirmou:

- `npm audit --omit=dev`: 0 vulnerabilidades.
- `npm audit`: 7 moderadas transitivas.
- Cadeia: `eslint-config-next@16.4.6` → `typescript-eslint@8.72.2` →
  `@typescript-eslint/typescript-estree` → `minimatch@10.2.6`.

O pacote vulnerável afeta apenas tooling de desenvolvimento e a correção
disponível sugere `npm audit fix`. Nenhuma atualização automática foi aplicada,
pois pode alterar o contrato do ESLint/Next.js. Reavaliar quando
`eslint-config-next` publicar cadeia compatível; não usar override arbitrário.
