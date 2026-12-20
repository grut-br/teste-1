---
description: Inicia um site institucional ou comercial completo com seleção contextual do arsenal
agent: manager
---

Execute a criação de site para: $ARGUMENTS

1. **Objetivo e Classificação:** `COMPLEX`. Planejar e implementar site multi-página sem inventar dados comerciais.
2. **Contexto e Detecção:** inspecionar diretório/stack primeiro; verificar se o projeto utiliza WEB TEMPLATE (`PROJECT_STATUS.md`, `src/starter-kits/catalog.ts`) ou arquitetura independente (`init-project.md`).
3. **Recursos e Seleção:** consultar `AI_CAPABILITY_REGISTRY.md`, `OPERATIONAL_ENVIRONMENT_GUIDE.md` (pre-flight) e `AI_RESOURCE_SELECTION_MATRIX.md` (*Site Institucional*) para gerar o `Resource Selection Plan`.
4. **Workflow e Skills:** seguir `.agents/workflows/new-website.md`. Carregar sob demanda: `briefing-strategy`, `copywriting`, `frontend-design`, `design-refinement`, `seo-engineering`, `accessibility-ux`, `performance-engineering`, `quality-assurance` (+ `frontend-implementation` e `motion-design` conforme stack e restrições).
5. **Agentes e Sequência:** `manager` (escopo + mapa de páginas + seleção) → `design-specialist` (identidade visual) → `frontend-specialist` (estrutura, conteúdo, conversão via `context7`) → `seo-specialist` (SEO técnico/local) → `qa-specialist` (navegador real + `axe-core` + performance), sem obrigar subagentes quando o coordenador executar adequadamente.
6. **Fallbacks:** usar `Select-String`/`read_file` enquanto `serena` estiver desabilitada; exploração visual local se `21st` estiver sem login; sem `higgsfield` no sandbox ou sem autorização explícita de créditos.
7. **Validação e Entregáveis:** comandos reais detectados no projeto (no WEB TEMPLATE: `lint`, `typecheck`, builds `static`/`runtime`, `test:e2e`, `audit:accessibility`, `audit:lighthouse`; observar protocolo `EACCES 127.0.0.1`) e `Resource Usage Log`.
