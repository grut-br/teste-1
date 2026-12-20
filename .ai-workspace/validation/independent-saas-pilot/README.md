# SERVICEHUB — Independent SaaS Pilot

Piloto backend multi-tenant para gerenciamento de ordens de serviço de pequenas empresas, construído com arquitetura em camadas e **zero dependências externas** sobre Node.js `v24+` (`node:http`, `node:sqlite`, `node:crypto`, `node:test`).

## Arquitetura em Camadas

- `src/domain/`: entidades, regras RBAC (`deny-by-default`) e erros tipados sem vazamento de stack.
- `src/application/`: validação server-side estrita, verificação de contexto autenticado e casos de uso com isolamento por `organizationId`.
- `src/infrastructure/`: repositório SQLite parametrizado com transações ACID (`sql/001_init.sql`) e logger JSON com redação de campos sensíveis.
- `src/http/`: servidor HTTP com headers defensivos, `x-request-id`, limite de payload e tratamento padronizado de erros.

## Como Executar Localmente

Pré-requisito: Node.js `v24+` e TypeScript `tsc` disponível no ambiente de desenvolvimento.

```bash
# Typecheck do piloto
npx --no-install tsc -p .ai-workspace/validation/independent-saas-pilot/tsconfig.json --noEmit

# Executar suíte nativa (unitários + integração HTTP/SQLite + segurança negativa)
node .ai-workspace/validation/independent-saas-pilot/scripts/run-tests.mjs
```

### Variáveis de Ambiente (`start`)

- `PORT`: porta HTTP (padrão `4100`).
- `SERVICEHUB_DB_PATH`: caminho do arquivo SQLite (padrão `:memory:` em execução efêmera local).
- `SERVICEHUB_TOKEN_SECRET`: segredo HMAC-SHA256 com no mínimo 32 caracteres (obrigatório quando `NODE_ENV=production`; em execução local sem `NODE_ENV=production`, gera segredo efêmero em memória apenas para a sessão).
