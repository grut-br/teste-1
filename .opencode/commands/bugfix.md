---
description: Diagnostica causa raiz, aplica correção mínima e valida regressão de um bug
agent: manager
---

Execute o diagnóstico e correção de bug para: $ARGUMENTS

1. **Objetivo e Classificação:** `MICRO` (Fast Track se isolado em 1–2 arquivos) ou `STANDARD`.
2. **Contexto Mínimo (Fast Track):** detectar rapidamente a stack e ler o arquivo/rota/módulo afetado e logs de erro; não carregar workflows longos nem `repomix` para bugs pontuais.
3. **Workflow e Skills:** seguir `.agents/workflows/bugfix.md`. Skills sob demanda: `quality-assurance` e a skill da camada afetada (`frontend-implementation` ou `backend-architecture`/`application-security`); adicionar `accessibility-ux`, `seo-engineering` ou `performance-engineering` apenas se a causa raiz tocar a área.
4. **Recursos e Fallbacks (`AI_CAPABILITY_REGISTRY.md` e `OPERATIONAL_ENVIRONMENT_GUIDE.md`):** usar `Playwright CLI` para reproduzir defeitos visuais/interativos (aplicando protocolo loopback `EACCES 127.0.0.1` se necessário); consultar `context7` MCP se envolver bug de API/versão. Como `serena` está desabilitada, usar `Select-String` (prioritário no Windows PowerShell; `rg` apenas se disponível no PATH) + `read_file` + verificação nativa.
5. **Agentes e Delegação:** `manager` reproduz/classifica → `frontend-specialist` (ou ajuste sob coordenação do `manager` se backend) corrige causa raiz → `qa-specialist` valida regressão (sem obrigar subagentes em micro-correções).
6. **Validação e Entregáveis:** causa raiz comprovada, correção mínima, testes de regressão reais detectados no projeto aprovados e risco residual documentado.
