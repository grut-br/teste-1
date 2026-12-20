# Workflow: design-review

**Objetivo:** criticar e refinar interface existente (`review`) de forma agnóstica à stack.
**Pré-requisito:** consultar `AI_CAPABILITY_REGISTRY.md` e `OPERATIONAL_ENVIRONMENT_GUIDE.md` (pre-flight de `21st`, 3 estados do `Higgsfield`, loopback `EACCES 127.0.0.1`).
**Skills (sob demanda):** `design-refinement`, `frontend-design` e `accessibility-ux`; `21st-ui-review` / `21st-ui-explore` apenas se autenticado e pertinente; `quality-assurance` quando houver critérios técnicos.
**Sequência:**
1. **Contexto e Inspeção:** ler briefing e direção visual do projeto (para auditoria ampla multi-pasta, o `manager` pode preparar contexto filtrado com `Repomix` canônico) → inspecionar a interface renderizada com capturas em **Playwright CLI** nos 5 viewports (`320px`, `390px`, `768px`, `1024px`, `1440px`, incluindo checagem condicional de SVGs/diagramas) e **axe-core**.
2. **Comparação e Recomendações:** usar `21st review` somente se `21st` CLI estiver autenticado (fallback: inspeção qualitativa + determinística local) → priorizar achados (P0–P3) de primeira dobra, hierarquia, ritmo, variedade, contraste e responsividade → indicar quando animação seletiva ou mídia via `Higgsfield` (condicionada a acesso fora do sandbox e autorização explícita de créditos) agregam valor.
**Conclusão:** relatório qualitativo priorizado com evidências visuais e técnicas (sem nota numérica inventada e sem consumo implícito de créditos).
