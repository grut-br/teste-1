---
description: Executa revisão visual e de direção de arte baseada em capturas e evidências
agent: manager
---

Execute a revisão de design para: $ARGUMENTS

1. **Objetivo e Classificação:** `REVIEW`. Auditar qualidade visual, hierarquia, ritmo, contraste e responsividade sem implementar mudanças silenciosas.
2. **Contexto e Recursos:** ler briefing/direção visual do projeto alvo e consultar `AI_CAPABILITY_REGISTRY.md` e `OPERATIONAL_ENVIRONMENT_GUIDE.md` (pre-flight de Playwright/capturas, loopback `EACCES 127.0.0.1` e `21st`).
3. **Workflow e Skills:** seguir `.agents/workflows/design-review.md` com `design-refinement`, `frontend-design` e `accessibility-ux` (`21st-ui-review` se autenticado; `quality-assurance` se houver inspeção técnica).
4. **Agentes e Execução:** `design-specialist` avalia direção de arte (primeira dobra, hierarquia, variedade de composição, contraste, tipografia, movimento e checagem condicional de SVGs/diagramas) usando capturas reais geradas por `qa-specialist` em `320px`, `390px`, `768px`, `1024px` e `1440px` (`Playwright` + `axe-core`), sem obrigar subagentes separados se o coordenador executar adequadamente.
5. **Fallbacks:** se `21st review` falhar por auth (`401`) ou não existir `.21st/`, executar revisão qualitativa + determinística via Playwright/`axe-core` sem bloquear a auditoria; nunca acionar `higgsfield` no sandbox ou sem autorização explícita de créditos.
6. **Validação e Entregáveis:** relatório priorizado (P0–P3) com evidências visuais reais e recomendações acionáveis (sem inventar nota numérica substitutiva).
