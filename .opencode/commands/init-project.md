---
description: Inicializa qualquer projeto (independente do WEB TEMPLATE ou baseado nele) com inspeção prévia do workspace, seleção condicional de skills e arquitetura
agent: manager
---

Execute o protocolo de inicialização para: $ARGUMENTS

1. **Objetivo e Classificação:** `COMPLEX`. Definir arquitetura, stack e arsenal antes de implementar qualquer código.
2. **Ordem Obrigatória de Inspeção (antes de carregar skills):**
   - Verifique primeiro o diretório de trabalho e a estrutura de pastas;
   - Leia `package.json`, quando existir, e identifique stack, runtime, gerenciador de pacotes, scripts e eventuais configurações herdadas (`tsconfig.json`, `eslint.config.*`);
   - Classifique se o diretório é vazio, existente, WEB TEMPLATE ou projeto independente. **Não presuma WEB TEMPLATE** para SaaS, ERP, API, dashboard, app ou projeto já existente; leia `PROJECT_STATUS.md` somente quando for WEB TEMPLATE.
3. **Carregamento Condicional de Skills e Workflow:** carregue `.agents/workflows/init-project.md`. Só então selecione as skills pelo escopo real:
   - **API-first / Backend-first:** `briefing-strategy` (quando houver descoberta de negócio), `backend-architecture` e `application-security` (não carregue automaticamente `frontend-design`, `accessibility-ux`, `quality-assurance` de UI, `seo-engineering`, `motion-design`, `21st-*` ou `higgsfield-*`);
   - **Projetos com frontend:** inclua design, implementação, acessibilidade e QA conforme necessidade real;
   - **Landing pages:** acione `.agents/workflows/new-landing-page.md`.
4. **Recursos e Ambiente Real:** consulte `AI_CAPABILITY_REGISTRY.md`, `AI_RESOURCE_SELECTION_MATRIX.md` e `OPERATIONAL_ENVIRONMENT_GUIDE.md`; execute pre-flight real (usando `context7`/`repomix` canônicos sem duplicação e fallbacks como `Select-String` sem `rg` / `serena` desabilitada).
5. **Isolamento de Projetos Independentes:** prefira criar projetos de produção em diretório ou repositório separado fora do WEB TEMPLATE; se experimental em `.ai-workspace/validation/`, nunca altere automaticamente `tsconfig.json` ou `eslint.config.mjs` da raiz e registre limitações/alternativas no `Resource Selection Plan`.
6. **Agentes, Aprovações e Entregáveis:** `manager` coordena arquitetura/backend/segurança com `backend-architecture`, `application-security` e `context7` (registrando a ausência de subagente backend dedicado), marca dependências não instaladas como *"A instalar no projeto alvo após aprovação"*, e entrega `Resource Selection Plan`, plano arquitetural, critérios de aceite e `Resource Usage Log`.
