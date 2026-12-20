# Workflow: bugfix

**Objetivo:** diagnosticar, corrigir e validar defeito com a menor alteração segura, respeitando a stack e os testes nativos do projeto.
**Skills (sob demanda):** `quality-assurance` e a skill pertinente à camada afetada (`frontend-implementation` para UI, `backend-architecture`/`application-security` para API/dados/auth); adicionar `seo-engineering`, `frontend-design`, `accessibility-ux` ou `performance-engineering` apenas conforme a causa raiz.
**Sequência:**
1. **Diagnóstico (Fast Track se isolado):** inspecionar o contexto e reproduzir o problema (com **Playwright CLI** quando visual/interativo ou teste nativo quando backend/API) → localizar referências afetadas via `Select-String` (prioritário no Windows; `rg` só se disponível no PATH), `read_file` e verificação nativa de tipos (sem recomendar `Serena MCP` enquanto desabilitada em `AI_CAPABILITY_REGISTRY.md`) → consultar **`Context7` MCP** (`context7`) se envolver API de framework/biblioteca.
2. **Correção Mínima:** aplicar a menor correção que resolva a causa raiz sem refatorar módulos não relacionados.
3. **Verificação de Regressão:** detectar e executar os testes e validadores reais do projeto (`lint`, `typecheck`, build, suíte unitária/integração, e no WEB TEMPLATE `npm run test:e2e`, `npm run audit:accessibility` e `npm run audit:quality` quando aplicável), observando o protocolo de loopback `EACCES 127.0.0.1` em `OPERATIONAL_ENVIRONMENT_GUIDE.md`.
**Conclusão:** causa raiz registrada, regressão validada com evidências reais e risco residual documentado.
