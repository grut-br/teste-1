---
description: Executa auditoria real de performance, bundle por rota e Core Web Vitals de laboratório
agent: manager
---

Execute a auditoria de performance para: $ARGUMENTS

1. **Objetivo e Classificação:** `REVIEW`.
2. **Contexto e Recursos:** inspecionar projeto e consultar `AI_CAPABILITY_REGISTRY.md` e `OPERATIONAL_ENVIRONMENT_GUIDE.md` (diferenciar sempre **JS transferido por rota** de **chunks totais compilados**, e **métricas lab** de **CWV de campo**).
3. **Workflow e Skills:** seguir `.agents/workflows/performance-audit.md` com `performance-engineering` e `quality-assurance`.
4. **Agentes, Validação e Entregáveis:** `qa-specialist` executa build aplicável do projeto, `npm run validate:performance` e `npm run audit:lighthouse` (quando no WEB TEMPLATE; ou medição compatível com o projeto alvo respeitando protocolo `EACCES 127.0.0.1`), entregando diagnóstico concreto de LCP, CLS, TBT/INP, FCP e peso de ativos/JS.
