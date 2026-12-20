---
description: Projeta, dirige visualmente, implementa e inspeciona uma landing page orientada à conversão
agent: manager
---

Execute a criação de landing page para: $ARGUMENTS

1. **Objetivo e Classificação:** `COMPLEX`. Construir landing page orientada à conversão com direção de arte própria e inspeção visual real, de forma agnóstica ao ambiente de destino.
2. **Detecção de Contexto e Scripts (obrigatória antes de selecionar stack/validação):**
   - Inspecione o diretório destino sem pressupor WEB TEMPLATE, Next.js, React, `src/` ou `package.json`.
   - Leia `PROJECT_STATUS.md` **apenas** se o destino for efetivamente o WEB TEMPLATE; em projetos independentes/existentes, siga `.agents/workflows/init-project.md` e detecte a stack, hospedagem e os **scripts de build, testes e validação realmente disponíveis no projeto**.
3. **Workflow e Seleção Contextual de Skills:** siga integralmente as 7 fases de `.agents/workflows/new-landing-page.md`:
   - **Base metodológica:** `briefing-strategy`, `copywriting`, `frontend-design`, `design-refinement`, `seo-engineering`, `accessibility-ux`, `performance-engineering`, `quality-assurance`;
   - **Condicionais:** `frontend-implementation` **apenas quando a stack/implementação justificar** (ex.: React/Next.js ou WEB TEMPLATE — uma landing page em HTML/CSS/JS puro pode implementar nativamente sem carregar instruções de Next.js); `motion-design`, `21st-*` e `higgsfield-generate` somente se compatíveis com a matriz e autorizadas após pre-flight.
4. **Recursos e Pre-flight:** consulte `AI_CAPABILITY_REGISTRY.md`, `AI_RESOURCE_SELECTION_MATRIX.md` e `OPERATIONAL_ENVIRONMENT_GUIDE.md` antes de acionar qualquer ferramenta externa.
5. **Divisão de Responsabilidades e Coordenação (alinhada às Fases 1–7):**
   - `manager`: briefing/contexto, coordenação, `Resource Selection Plan` (Fase 4) e `Resource Usage Log` (Fase 7);
   - `design-specialist`: pesquisa visual (Fase 1), direção de arte (Fase 2), exploração estrutural de Hero (Fase 3) e apoio à revisão qualitativa (Fases 6–7);
   - `frontend-specialist`: implementação conforme a stack identificada (Fase 5);
   - `seo-specialist`: estratégia e implementação de SEO adequadas ao projeto (Fase 5);
   - `qa-specialist`: inspeção funcional, responsiva (`320`–`1440px`), acessibilidade e qualidade (Fases 6–7).
   - **Coordenação prática:** não é obrigatório criar subagentes separados quando a execução puder ser realizada adequadamente pelo agente coordenador.
6. **Fallbacks:** se `21st` retornar `401`/desconectado, criar 2–3 alternativas estruturais de Hero localmente; se `serena` estiver desabilitada, usar `Select-String` + `read_file`; se `higgsfield` não tiver autorização/acesso no sandbox, usar ativos reais, SVG ou CSS.
7. **Validação e Entregáveis:** proibido aprovar apenas por build/TS; exigir avaliação qualitativa visual nas capturas (incluindo checagem condicional de SVGs/diagramas quando presentes), os **comandos reais detectados no projeto** (scripts exclusivos do WEB TEMPLATE como `build:static`, `validate:*`, `test:e2e`, `audit:accessibility` ou `audit:lighthouse` **somente** quando pertencer ao boilerplate) e `Resource Usage Log`.
