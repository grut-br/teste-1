---
description: Executa auditoria WCAG 2.2 AA automatizada (axe-core), teclado e checklist manual
agent: manager
---

Execute a auditoria de acessibilidade para: $ARGUMENTS

1. **Objetivo e Classificação:** `REVIEW`.
2. **Contexto e Recursos:** detectar comandos/ferramentas de acessibilidade do projeto alvo e consultar `AI_CAPABILITY_REGISTRY.md` + `OPERATIONAL_ENVIRONMENT_GUIDE.md` (`Playwright CLI`, `@axe-core/playwright`, protocolo `EACCES 127.0.0.1`). Não remover regras do `axe-core` nem declarar conformidade total sem revisão manual complementar.
3. **Workflow e Skills:** seguir `.agents/workflows/accessibility-audit.md` com `accessibility-ux` e `quality-assurance`.
4. **Agentes, Validação e Entregáveis:** `qa-specialist` executa os validadores disponíveis no projeto (`npm run validate:accessibility`, `npm run audit:accessibility`, `npm run test:e2e` e `npm run audit:lighthouse` quando no WEB TEMPLATE; ou Playwright + `axe-core` nativos em projetos independentes), navegação por teclado/foco/`prefers-reduced-motion` e verificação `320`–`1440px`, entregando relatório com limitações explícitas.
