# Workflow: new-website

**Objetivo:** iniciar site institucional ou comercial com escopo controlado (em projeto independente ou no WEB TEMPLATE).
**Pré-requisito de descoberta:** inspecionar o workspace, consultar `AI_CAPABILITY_REGISTRY.md` (pre-flight/fallbacks), `OPERATIONAL_ENVIRONMENT_GUIDE.md` e `AI_RESOURCE_SELECTION_MATRIX.md` (*Site Institucional*) para gerar o `Resource Selection Plan`. Em projetos fora do boilerplate, seguir `init-project.md`.
**Skills (sob demanda):** `briefing-strategy`, `frontend-design`, `copywriting`, `design-refinement`, `seo-engineering`, `accessibility-ux`, `performance-engineering` e `quality-assurance` (`frontend-implementation`, `motion-design` e `21st-*` conforme stack, restrições e disponibilidade).
**Sequência:**
1. **Planejamento e Contexto:** briefing sem inventar dados → detectar WEB TEMPLATE (`PROJECT_STATUS.md` e Starter Kit opcional) ou arquitetura local → mapa de páginas (usar `Repomix` canônico filtrado apenas em análises multi-pasta; para busca de código, usar `Select-String` + `read_file`, sem recomendar `Serena` enquanto desabilitada).
2. **Direção Visual e Mídia:** definir identidade visual → explorar referências no `21st.dev` somente se autenticado (fallback: exploração estrutural local) → avaliar mídia via `Higgsfield` considerando os 3 estados do Registry (bloqueio no sandbox e autorização explícita de créditos) → decidir animação seletiva compatível com as restrições.
3. **Implementação:** consultar `Context7` MCP (`context7`) para APIs específicas → estruturar conteúdo conforme stack → implementar páginas e conversão → refinamento visual.
4. **Engenharia de Qualidade:** detectar e executar validações reais compatíveis com o projeto (build aplicável, Playwright CLI em `320`–`1440px`, `axe-core` + revisão manual e auditoria SEO/performance; scripts `npm run test:e2e`, `audit:accessibility` e `audit:lighthouse` aplicam-se diretamente no WEB TEMPLATE, observando protocolo `EACCES 127.0.0.1`), registrando `Resource Usage Log`.
**Conclusão:** critérios do projeto aprovados, entrega validada em navegador real sem dados inventados e documentação do projeto alvo atualizada.
