# Relatório de conclusão — Sprint W1

## 1. Resumo executivo

A W1 definiu e implementou a arquitetura com dois perfis explícitos: Static
Export para hospedagens compartilhadas e Next.js Runtime para ambientes com
Node.js. A base existente foi preservada, a configuração foi centralizada e os
dois builds foram executados e servidos localmente com sucesso.

## 2. Situação encontrada na W0

- Next.js instalado: **16.4.6**.
- App Router já presente, com `layout.tsx` e `page.tsx` mínimos.
- TypeScript strict e alias `@/*` configurados.
- `next.config.ts` ainda vazio.
- Não existia documentação arquitetural em `docs/architecture/`.
- O script `next lint` falhava porque o comando foi removido no Next.js 16.

## 3. Arquitetura definida

- App Router e React Server Components como padrão.
- Client Components somente quando houver interatividade real no navegador.
- Conteúdo local em `src/content/` e configurações de projeto em `src/config/`.
- CMS, banco de dados e backend não são requisitos do núcleo.
- Static Export ativa `output: "export"` e `images.unoptimized`.
- Runtime usa o build padrão do Next.js.

## 4. Estratégia de publicação

- `npm run build:static` gera o artefato em `out/`.
- `npm run build:runtime` gera o build para `npm run start`.
- A configuração usa `BUILD_PROFILE` por meio de um script Node portável.
- `out/` pode ser enviado para a raiz pública de Hostinger Business ou
  HostGator; isso ainda requer teste real de hospedagem.
- Vercel pode usar o build Runtime sem configuração específica do provedor.

## 5. Matriz de compatibilidade

Registrada em `docs/architecture/FEATURE_COMPATIBILITY_MATRIX.md`, incluindo
rotas, Metadata API, sitemap, robots, imagens, fontes, formulários externos,
WhatsApp, API Routes, Server Actions, Middleware, cookies e ISR.

## 6. Arquivos criados ou alterados

- `package.json` e `package-lock.json`
- `next.config.ts`
- `eslint.config.mjs`
- `scripts/build.mjs`
- `scripts/validate-static.mjs`
- `scripts/validate-runtime.mjs`
- `src/config/site.ts`
- `src/content/site.ts`
- `docs/architecture/RENDERING_STRATEGY.md`
- `docs/architecture/DEPLOYMENT_ARCHITECTURE.md`
- `docs/architecture/FEATURE_COMPATIBILITY_MATRIX.md`
- `docs/architecture/CONTENT_ARCHITECTURE.md`
- `docs/architecture/ARCHITECTURE_DECISIONS.md`
- `PROJECT_STATUS.md`
- `docs/WEB_TEMPLATE_MASTER_ROADMAP.md`

## 7. Dependências

Adicionadas como dependências de desenvolvimento: `eslint` e
`eslint-config-next`. O script de lint foi migrado de `next lint` para ESLint
flat config.

`npm audit --omit=dev` reporta zero vulnerabilidades. O audit completo reporta
7 vulnerabilidades moderadas em dependências transitivas de desenvolvimento
relacionadas a `typescript-eslint`/`minimatch`; `npm audit fix` não resolveu o
encadeamento sem atualização incompatível. Isso não afeta o artefato de
produção, mas permanece pendência para revisão na W2.

## 8. Comandos executados e resultados

| Comando | Resultado |
|---|---|
| `npm run lint` | Aprovado |
| `npm run typecheck` | Aprovado |
| `npm run build:static` | Aprovado; páginas prerenderizadas |
| `npm run validate:static` | Aprovado; `out/index.html` respondeu HTTP 200 e contém title/description |
| `npm run build:runtime` | Aprovado |
| `npm run validate:runtime` | Aprovado; Runtime respondeu HTTP 200 |
| `npm audit --omit=dev` | 0 vulnerabilidades |

## 9. Limitações

- Não houve deploy real em Hostinger Business, HostGator ou Vercel.
- O ambiente local não possui um interpretador Python disponível para uma
  segunda simulação com servidor não-Node; a validação HTTP foi feita com um
  servidor mínimo Node e o artefato contém apenas arquivos estáticos.
- Ainda não há rotas dinâmicas, sitemap, robots, formulários ou integrações.
- O teste estático local valida artefato e entrega HTTP, não regras do provedor.
- O audit de desenvolvimento mantém 7 vulnerabilidades moderadas transitivas.

## 10. Decisões registradas

As decisões ADR-W1-001 a ADR-W1-005 estão em
`docs/architecture/ARCHITECTURE_DECISIONS.md`.

## 11. Pendências

- Reavaliar a cadeia ESLint/TypeScript ESLint e suas vulnerabilidades.
- Testar publicação real em Hostinger Business quando houver domínio/conta de
  homologação.
- Definir convenções mais detalhadas de conteúdo na W2/W3, sem CMS obrigatório.

## 12. Recomendações para W2

Construir o Agent Framework e as skills modulares sobre esta arquitetura,
incluindo workflows que exijam seleção explícita do perfil de build e execução
das validações antes de marcar uma sprint como concluída.
