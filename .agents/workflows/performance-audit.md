# Workflow: performance-audit

**Objetivo:** medir, diagnosticar e otimizar desempenho real de carregamento e interação em qualquer projeto web, respeitando a arquitetura e o modelo de build detectados.
**Pré-requisito:** consultar `AI_CAPABILITY_REGISTRY.md` e `OPERATIONAL_ENVIRONMENT_GUIDE.md` (protocolo de loopback `EACCES 127.0.0.1` e pre-flight).
**Skills (sob demanda):** `performance-engineering` e `quality-assurance`; `frontend-implementation` apenas para correção aprovada.
**Sequência:**
1. **Orçamento Estrutural e Bundle:** detectar scripts de build/análise do projeto; executar `npm run validate:performance` apenas quando no WEB TEMPLATE, diferenciando sempre **total de chunks compilados** de **JS transferido por rota** (ou peso de ativos em sites estáticos).
2. **Medição em Navegador / Lighthouse CI:** quando disponível e aplicável ao projeto, executar auditoria em build de produção (`npm run audit:lighthouse` usando `lighthouserc.json` com saída em `reports/lighthouse/` no WEB TEMPLATE, ou `lhci`/análise de rede e bundle nativos em projetos independentes).
3. **Diagnóstico Concreto:** analisar recursos críticos, LCP, TBT/INP, CLS, fontes, imagens e eventual impacto de bibliotecas de animação (GSAP, Motion, Rive), sem depender exclusivamente do score geral e registrando condições de execução (rede, cache, CPU, lab vs campo).
**Conclusão:** resultados comparáveis, diagnósticos concretos, limites de ambiente e trade-offs documentados.
