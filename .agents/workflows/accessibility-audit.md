# Workflow: accessibility-audit

**Objetivo:** avaliar WCAG 2.2 AA e UX inclusiva com automação em navegador real e checklist manual complementar em qualquer interface web.
**Pré-requisito:** consultar `AI_CAPABILITY_REGISTRY.md` e `OPERATIONAL_ENVIRONMENT_GUIDE.md` (restrição de loopback `127.0.0.1` no sandbox Windows).
**Skills (sob demanda):** `accessibility-ux` e `quality-assurance`; `frontend-implementation` apenas para correções autorizadas.
**Sequência:**
1. **Detecção e Contratos Estruturais:** inspecionar scripts e arquitetura do projeto; executar `npm run validate:accessibility` exclusivamente quando no WEB TEMPLATE.
2. **Auditoria Automatizada em Navegador (`axe-core` + Playwright):** detectar os comandos nativos (`npm run audit:accessibility` e `npm run test:e2e` no WEB TEMPLATE, ou execução compatível do `@axe-core/playwright` em projetos independentes) nos viewports `320px`, `390px`/`375px`, `768px`, `1024px` e `1440px`, classificando violações em `critical`, `serious`, `moderate` ou `minor`.
3. **Lighthouse Accessibility (quando aplicável e disponível):** verificar a categoria Accessibility via `npm run audit:lighthouse` (no boilerplate) ou `lhci` em projetos independentes.
4. **Revisão Manual Complementar (Obrigatória):** inspecionar ordem de teclado, visibilidade real do foco, leitura de tela, `prefers-reduced-motion` e zoom de 200%. Nunca declarar conformidade WCAG 2.2 AA completa apenas com `axe-core`.
**Conclusão:** achados reproduzíveis classificados por severidade, limitações explícitas e regressões verificadas.
