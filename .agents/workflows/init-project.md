# Workflow: init-project

**Objetivo:** inicializar qualquer novo projeto (ou diagnosticar projeto existente) — **com total independência do WEB TEMPLATE** — inspecionando primeiro o workspace real e selecionando contexto, stack e arsenal antes de escrever código.

**Escopo coberto:** Landing page independente, Site institucional, SaaS, ERP, Aplicação web, Dashboard, API/Backend, Plataforma de conteúdo, Ferramenta interna ou Projeto já existente.

**Referências obrigatórias:** [`AI_CAPABILITY_REGISTRY.md`](../../AI_CAPABILITY_REGISTRY.md), [`AI_RESOURCE_SELECTION_MATRIX.md`](../../AI_RESOURCE_SELECTION_MATRIX.md) e [`OPERATIONAL_ENVIRONMENT_GUIDE.md`](../../OPERATIONAL_ENVIRONMENT_GUIDE.md).

---

## Regras de Independência Arquitetural e Isolamento

1. **Inspeção antes de qualquer seleção de skills:** nunca carregue skills metodológicas ou presuma caminhos do boilerplate (`src/config/*`, `src/content/*`, `src/starter-kits/*`, `npm run build:static`) antes de inspecionar o diretório de trabalho atual.
2. **Não impor o WEB TEMPLATE:** SaaS, ERPs, APIs, ferramentas internas e projetos já existentes **não devem** herdar limitações de site estático nem contratos do WEB TEMPLATE. Leia `PROJECT_STATUS.md` apenas quando o projeto for explicitamente baseado no WEB TEMPLATE.
3. **Prioridade da arquitetura local:** em projetos já existentes, preserve estrutura, convenções, gerenciador de pacotes e suíte de testes originais.
4. **Isolamento físico e configurações herdadas:**
   - Projetos de produção independentes devem preferencialmente ser criados em **diretório ou repositório separado**, fora da árvore do WEB TEMPLATE.
   - Projetos experimentais internos podem permanecer em `.ai-workspace/validation/`, desde que suas ferramentas e scripts não sejam confundidos com os do repositório hospedeiro.
   - **Nunca alterar automaticamente** o `tsconfig.json` ou o `eslint.config.mjs` da raiz do repositório hospedeiro para acomodar um projeto experimental.
   - Detecte configurações herdadas do diretório pai (`tsconfig.json`, `eslint.config.mjs`, `package.json`) que possam capturar arquivos de subprojetos e registre limitações e alternativas (ex.: compilação em diretório temporário, `tsconfig` próprio) no `Resource Selection Plan`.
5. **Proibição de suposições externas:** execute pre-flight de disponibilidade real no `AI_CAPABILITY_REGISTRY.md` e respeite as restrições do ambiente Windows/Sandbox (`OPERATIONAL_ENVIRONMENT_GUIDE.md`) antes de planejar o uso de qualquer MCP ou CLI.

---

## Sequência Obrigatória de Inspeção e Planejamento (11 Passos Antes de Implementar)

1. **Verificar diretório de trabalho e estrutura de diretórios** (raiz atual, subpastas existentes e eventual presença do repositório hospedeiro).
2. **Ler `package.json`, quando existir** (nome do projeto, `type`, `dependencies`, `devDependencies` e `scripts`), além de `tsconfig.json` / `eslint.config.*` herdados que possam afetar subdiretórios.
3. **Identificar stack, runtime, gerenciador de pacotes e scripts** disponíveis no ambiente real (ex.: versão de Node, `npm`/`pnpm`, `tsc`, Docker/banco).
4. **Identificar se o diretório é vazio, existente, WEB TEMPLATE ou projeto independente** (classificando também o tipo de produto: API/Backend, SaaS, ERP, App Web, Site Institucional ou Landing Page).
5. **Só então selecionar o contexto metodológico e as skills** aplicando a política de carregamento condicional abaixo (respeitando carregamento progressivo).
6. **Consultar `AI_CAPABILITY_REGISTRY.md` e `AI_RESOURCE_SELECTION_MATRIX.md`** para mapear o projeto na linha correspondente e checar a precedência operacional.
7. **Executar pre-flight real dos recursos selecionados** (MCPs canônicos como `context7` e `repomix`, evitando duplicados `mcp-integrations_*`, e validando estado real de `21st`, `higgsfield`, `serena`, `rg`, loopback e CLIs de QA conforme `OPERATIONAL_ENVIRONMENT_GUIDE.md`).
8. **Produzir `Resource Selection Plan` obrigatório** preenchendo as categorias aplicáveis (`Essencial`, `Recomendado`, `Opcional`, `Desnecessário`, `Indisponível + Fallback`), avaliando se Starter Kits se aplicam (somente em LPs/sites no WEB TEMPLATE) e registrando eventuais restrições herdadas do diretório pai.
9. **Identificar dependências externas, lacunas e aprovações necessárias** (marcar bibliotecas ainda não instaladas como *"A instalar no projeto alvo após aprovação"*; registrar lacunas de papéis como `manager` + `context7` conduzindo backend/segurança quando aplicável).
10. **Produzir planejamento arquitetural** (estrutura de pastas isolada, camadas, modelagem/persistência, contratos de API, segurança/RBAC/validação, observabilidade e estratégia de testes compatível com a stack).
11. **Consolidar diagnóstico, critérios de aceite e próximos passos**, aguardando aprovação antes de instalar dependências ou iniciar código produtivo.

---

## Carregamento Condicional de Skills (Contextual e Justificado)

A seleção de skills deve acompanhar o escopo real detectado nos passos 1–4, evitando desperdício de tokens com instruções irrelevantes (sem transformar a regra em uma lista mecânica e rígida):

- **Projetos API-first / Backend-first (sem UI na entrega inicial):**
  - Carregar `briefing-strategy` (quando houver necessidade de descoberta/escopo de negócio), `backend-architecture` e `application-security`.
  - Carregar outras skills somente quando justificadas pelo escopo.
  - **Não carregar automaticamente:** `frontend-design`, `accessibility-ux`, `quality-assurance` para UI, `seo-engineering`, `motion-design`, skills `21st-*` e skills `higgsfield-*`.
- **Projetos com frontend (SaaS/ERP/Dashboard/App com interface web):**
  - Além de `briefing-strategy`, `backend-architecture` e `application-security` (quando houver backend/auth), carregar `frontend-design`, `accessibility-ux`, `quality-assurance` (e `design-refinement` / `frontend-implementation` conforme a necessidade real da entrega).
- **Projetos de landing page ou site institucional:**
  - Quando for landing page, aplicar o workflow específico [`.agents/workflows/new-landing-page.md`](./new-landing-page.md) (incluindo pesquisa, direção de arte em 7 fases e inspeção visual), selecionando `briefing-strategy`, `copywriting`, `frontend-design`, `design-refinement`, `seo-engineering`, `accessibility-ux`, `performance-engineering` e `quality-assurance` conforme necessidade real. Omitir `backend-architecture` e `application-security` quando estáticos sem backend.

---

## Conclusão e Critérios de Saída

- A implementação **só começa** após a inspeção do workspace, o `Resource Selection Plan` e o plano arquitetural estarem definidos e compatíveis com as restrições declaradas.
- Ao concluir a execução, registrar o `Resource Usage Log` indicando recursos efetivamente acionados, bloqueios ambientais (como `EACCES 127.0.0.1` ou sandbox) e fallbacks aplicados.
