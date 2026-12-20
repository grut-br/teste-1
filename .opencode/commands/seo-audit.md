---
description: Executa auditoria técnica, semântica e local de SEO com evidências reais
agent: manager
---

Execute a auditoria SEO para: $ARGUMENTS

1. **Objetivo e Classificação:** `REVIEW`.
2. **Contexto e Recursos:** detectar rotas, camada SEO e scripts disponíveis no projeto (`src/config/seo.ts`, `src/lib/seo/`, `robots.ts`, `sitemap.ts` no WEB TEMPLATE ou equivalente local). Consultar `AI_CAPABILITY_REGISTRY.md` e `OPERATIONAL_ENVIRONMENT_GUIDE.md` (`context7` para Metadata/Schema.org; `Select-String` + `read_file` no lugar de `serena` desabilitada).
3. **Workflow e Skills:** seguir `.agents/workflows/seo-audit.md` com `seo-engineering` e `quality-assurance`.
4. **Agentes, Validação e Entregáveis:** `seo-specialist` + `qa-specialist` (sem obrigar subagentes separados quando o coordenador executar adequadamente) aplicam `npm run validate:seo` (somente quando no WEB TEMPLATE) e auditoria renderizada compatível (`npm run audit:lighthouse` no boilerplate ou `lhci`/verificação local em externos, observando `EACCES 127.0.0.1`), entregando achados por severidade sem prometer ranking.
