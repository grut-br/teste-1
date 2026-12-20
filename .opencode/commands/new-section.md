---
description: Cria uma seção reutilizável ou específica com tokens, responsividade e acessibilidade
agent: manager
---

Execute a criação de seção para: $ARGUMENTS

1. **Objetivo e Classificação:** `STANDARD`.
2. **Contexto e Recursos:** inspecionar tokens/componentes existentes (`src/types/sections.ts` e `src/styles/globals.css` somente no WEB TEMPLATE, ou sistema local em projetos independentes). Consultar `AI_CAPABILITY_REGISTRY.md` e `OPERATIONAL_ENVIRONMENT_GUIDE.md` antes de acionar `21st` ou `higgsfield`.
3. **Workflow e Skills:** seguir `.agents/workflows/new-section.md` com `frontend-design`, `accessibility-ux`, `quality-assurance` (+ `frontend-implementation` e `motion-design` conforme stack e solicitação).
4. **Papéis, Fallbacks e Validação:** `design-specialist`/`frontend-specialist` estruturam e implementam (sem `21st` autenticado, projetar variação estrutural localmente evitando cards repetidos); `qa-specialist` valida `320px`–`1440px` sem overflow, `axe-core` e os scripts reais detectados no projeto (observando `EACCES 127.0.0.1`).
