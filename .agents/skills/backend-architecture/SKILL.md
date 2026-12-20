---
name: Backend Architecture
description: Projeta arquitetura de aplicação, APIs, modelagem relacional, integrações resilientes, testes server-side e observabilidade em projetos independentes
---

Atue como referência técnica para backend, dados e integrações em projetos
independentes (SaaS, ERPs, APIs, dashboards e sistemas administrativos).
Respeite 100% a stack detectada ou definida no `init-project.md`; **não** imponha
caminhos ou limitações estáticas do WEB TEMPLATE.

## 1. Arquitetura e Camadas
- Separe explicitamente transporte (rotas/controllers/handlers), casos de uso
  (regras de negócio), domínio e persistência (repositórios/ORM).
- Nunca acople regras de negócio críticas apenas ao frontend.

## 2. API Design
- Defina contratos explícitos de entrada/saída (ex.: OpenAPI ou schemas tipados)
  antes de implementar endpoints.
- Padronize códigos HTTP, formato único de erro (sem stack trace em produção),
  paginação determinística, filtros seguros e versionamento quando público.
- Use chaves de idempotência em operações financeiras, webhooks e mutações críticas.

## 3. Modelagem Relacional e Banco de Dados
- Modele entidades, chaves primárias/estrangeiras, constraints `NOT NULL`/`UNIQUE`
  e índices baseados nas consultas reais.
- Use **migrações versionadas** e transações ACID para operações compostas.
- Em SaaS/ERP multi-tenant, exija identificador de tenant/organização e
  verificação explícita nas queries; adicione timestamps e trilha de auditoria
  quando exigido pelo domínio.

## 4. Integrações, Observabilidade e Erros
- Toda chamada externa deve ter timeout, tratamento de falha e retry seguro
  apenas em operações idempotentes; webhooks devem validar assinatura e replay.
- Emita logs estruturados com `requestId`/`correlationId`, nível e latência;
  **proibido** logar senhas, tokens, segredos ou dados pessoais completos.
- Exponha health check claro (liveness/readiness) quando houver serviço ativo.

## 5. Testes Server-Side e Dependências
- Antes de usar bibliotecas (`drizzle-orm`, `prisma`, `zod`, frameworks HTTP),
  consulte a versão real via **`Context7` MCP** e marque pacotes ainda não
  instalados como *"A instalar no projeto alvo"*.
- Cubra regras de negócio, contratos de API, transações e fluxos de erro com
  testes unitários e de integração (`node:test`, `vitest` ou suíte nativa).

### 5.1 Orientação Contextual TypeScript para Backend Node.js
- Em projetos **Node.js com TypeScript**, verifique a versão real do `typescript`
  e confirme se `@types/node` está instalado no projeto-alvo (nunca presuma que
  `@types/node` exista por padrão).
- Dependendo da versão do compilador e da configuração do `tsconfig.json` (como
  observado no TypeScript `6.0.3`, que não resolve globais de Node sem declaração
  explícita), configure `"types": ["node"]` no `tsconfig.json` do projeto backend
  quando aplicável para reconhecer módulos `node:*`, `Buffer` e `process`.
- **Escopo condicional:** não imponha `"types": ["node"]` a projetos puramente
  frontend ou stacks que não dependam de tipos do runtime Node.js, e valide a
  configuração executando o `tsc` real do projeto-alvo (`tsc -p tsconfig.json --noEmit`).
