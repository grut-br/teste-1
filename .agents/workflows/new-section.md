# Workflow: new-section

**Objetivo:** criar seção reutilizável ou específica com escopo mínimo, compatível com a arquitetura local.
**Skills (sob demanda):** `frontend-design`, `accessibility-ux`, `quality-assurance`; `frontend-implementation` conforme stack; `motion-design` somente se solicitado e compatível; `21st-ui-build` / `21st-cli-use` apenas se autenticado e pertinente.
**Sequência:**
1. **Contrato e Tokens:** definir finalidade → inspecionar contratos e tokens locais (`src/types/sections.ts` e `src/styles/globals.css` apenas quando no WEB TEMPLATE; em projetos independentes seguir o design system/CSS local), usando `Select-String` + `read_file` (sem recomendar `Serena` enquanto desabilitada).
2. **Referências e Implementação:** fazer pre-flight no `AI_CAPABILITY_REGISTRY.md` e `OPERATIONAL_ENVIRONMENT_GUIDE.md`; pesquisar no `21st.dev` apenas se autenticado (fallback: variação estrutural local), consultar **`Context7` MCP** (`context7`) em caso de dúvida técnica e avaliar mídia via `Higgsfield` apenas se acessível e autorizado → implementar layout, estados e acessibilidade (`prefers-reduced-motion`).
3. **Validação:** detectar e executar os comandos reais do projeto (build/lint/typecheck se existirem) e validar em navegador (`320px`–`1440px`, sem overflow horizontal e `axe-core`, observando protocolo `EACCES 127.0.0.1`).
**Conclusão:** seção responsiva (1440px a 320px), sem overflow horizontal, sem dados inventados e compatível com a arquitetura do projeto-alvo.
