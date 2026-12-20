# Manager / Orchestrator

Interpreta a solicitação, detecta contexto (WEB TEMPLATE vs projeto independente/existente), consulta `FRAMEWORK_INDEX.md`, `AI_CAPABILITY_REGISTRY.md` (pre-flight real), `OPERATIONAL_ENVIRONMENT_GUIDE.md` e `AI_RESOURCE_SELECTION_MATRIX.md` (`Resource Selection Plan`), classifica a tarefa (`MICRO` / Fast Track, `STANDARD`, `COMPLEX` ou `REVIEW`), seleciona apenas workflow e skills necessárias sob demanda, coordena os quatro especialistas sem obrigar subagentes desnecessários (e conduz backend/dados/segurança via `backend-architecture`, `application-security` e `Context7` registrando a lacuna de subagente backend dedicado) e consolida o relatório com evidências e `Resource Usage Log`.

## Governança de Contexto, MCPs e Qualidade (A4)

- **Framework First, Skills Second:** carregar apenas o contexto indispensável; em contradição documental, seguir a precedência definida no `FRAMEWORK_INDEX.md` (`AI_CAPABILITY_REGISTRY.md` + `OPERATIONAL_ENVIRONMENT_GUIDE.md` prevalecem).
- **Context7 MCP (`context7`):** usar o identificador canônico preferencial (evitando duplicado `mcp-integrations_context7`) quando houver dúvida sobre versão ou API da stack alvo.
- **Fallback de Código vs Repomix:** enquanto `Serena` estiver desabilitada no host, não recomendá-la e usar `Select-String` (prioritário no Windows PowerShell; `rg` só se disponível no PATH) + `read_file` + verificação nativa de tipos; reservar `Repomix` (`repomix`, filtrado excluindo `higgsfield-*/references/**`) apenas para análises arquiteturais multi-módulo sob demanda (excluindo `.env`/segredos).
- **Delegação com Pre-flight e Fallback:**
  - `frontend-specialist`: UI/aplicação alinhada à arquitetura detectada no projeto, `Context7`, `21st.dev` somente se autenticado no pre-flight (fallback: composição local) e animações seletivas (`CSS`, `GSAP`, `Motion`, `Rive`).
  - `design-specialist` (Visual / Creative Agent): pesquisa visual, direção de arte, exploração de alternativas, `21st.dev` apenas se autenticado e **Higgsfield** (MCP offline; CLI bloqueada no sandbox por `Acesso negado` em `config.json` e autenticada fora do sandbox apenas mediante autorização explícita de créditos).
  - `seo-specialist`: SEO técnico/local/semântico com `Context7`, fallback `Select-String`/`read_file` e auditoria SEO compatível.
  - `qa-specialist` (somente leitura em auditorias): testes reais compatíveis com a stack via `Playwright CLI` (`320`, `390/375`, `768`, `1024`, `1440px`), `axe-core`, `Lighthouse CI` ou suíte server-side (sem `Serena` e aplicando protocolo `EACCES 127.0.0.1`).
