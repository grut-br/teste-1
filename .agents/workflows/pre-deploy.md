# Workflow: pre-deploy

**Objetivo:** certificar publicação antes do envio para produção ou homologação, adaptando os critérios à arquitetura real do projeto (modo somente leitura na auditoria; não alterar código sem aprovação).
**Pré-requisito:** consultar `AI_CAPABILITY_REGISTRY.md` e `OPERATIONAL_ENVIRONMENT_GUIDE.md`.
**Skills (sob demanda):** `quality-assurance`; para projetos web/sites: `performance-engineering`, `accessibility-ux` e `seo-engineering`; para APIs/backends/SaaS: `backend-architecture` e `application-security`.
**Sequência:**
1. **Perfil, Segurança e Checks Estáticos:** detectar se o projeto é WEB TEMPLATE (`Static Export`/`Runtime`) ou projeto independente (site estático, app frontend, SaaS ou API/backend) → executar apenas os checks reais disponíveis (`validate:framework` e `validate:security` somente no WEB TEMPLATE; no projeto alvo: `lint`, `typecheck`, `npm audit --omit=dev` ou auditoria equivalente de dependências e verificação de segredos/env).
2. **Builds, Contratos e Dados:** gerar builds novos compatíveis com o projeto (`build:static`/`build:runtime` no boilerplate, build nativo em externos, ou checagem de migrações/health check/testes negativos em APIs/backends) e validar CSP/rotas internas/autorização aplicáveis.
3. **Validação em Execução Real:** quando houver UI/páginas web, executar Playwright CLI (`320`–`1440px`), `axe-core` e Lighthouse CI (`npm run test:e2e`, `audit:accessibility` e `audit:lighthouse` no WEB TEMPLATE, ou equivalentes locais); quando API/backend, executar suíte unitária/integração/contrato real. Respeitar protocolo de loopback `EACCES 127.0.0.1` e nunca declarar aprovação presumida.
**Conclusão:** todos os comandos e evidências reais registrados; limitações externas de ambiente ou provedor explicitadas.
