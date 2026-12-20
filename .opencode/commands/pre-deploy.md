---
description: Executa certificação técnica e visual completa antes de publicar em produção
agent: manager
---

Execute a verificação pré-deploy para: $ARGUMENTS

1. **Objetivo e Classificação:** `REVIEW`. Certificar segurança, builds, testes, SEO/acessibilidade/performance (quando web) ou contratos/segurança (quando backend/API) antes da publicação.
2. **Contexto e Recursos:** detectar se o projeto é WEB TEMPLATE (`PROJECT_STATUS.md`, perfis `Static Export` / `Runtime`) ou projeto independente. Consultar `AI_CAPABILITY_REGISTRY.md` e `OPERATIONAL_ENVIRONMENT_GUIDE.md` para pre-flight e restrições de loopback.
3. **Workflow e Skills:** seguir `.agents/workflows/pre-deploy.md` (somente leitura; não alterar código sem aprovação), selecionando `quality-assurance` + skills compatíveis ao tipo de projeto (`performance-engineering`, `accessibility-ux`, `seo-engineering` para web; `backend-architecture`, `application-security` para SaaS/API).
4. **Agentes e Sequência:** `manager` confere escopo/ambiente → `qa-specialist` executa os validadores e testes realmente existentes no projeto (`lint`, `typecheck`, builds aplicáveis, `npm audit --omit=dev`, `Playwright CLI` `320`–`1440px` / `axe-core` / `Lighthouse CI` para UI ou suíte server-side para API) → `seo-specialist` confere indexação/robots/sitemap/canonical quando web pública.
5. **Fallbacks:** se ferramentas de browser ou loopback (`EACCES 127.0.0.1`) estiverem bloqueadas no sandbox local, registrar a evidência e solicitar execução controlada fora do sandbox ou declarar explicitamente o que não pôde ser medido (proibido declarar aprovação presumida).
6. **Entregáveis:** tabela de evidências reais por comando/viewport/métrica, lista de bloqueios P0/P1 (se houver) e limitações externas do provedor.
