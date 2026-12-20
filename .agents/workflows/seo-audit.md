# Workflow: seo-audit

**Objetivo:** revisar SEO técnico, semântico e local de página ou projeto de forma agnóstica à stack.
**Skills (sob demanda):** `seo-engineering` e `quality-assurance`.
**Sequência:**
1. **Inspeção Semântica de Código:** detectar camada SEO e scripts reais do projeto (`src/config/seo.ts` e `src/lib/seo/` no WEB TEMPLATE, ou `<head>`/Metadata API/sitemap equivalentes em projetos independentes) usando `Select-String` (prioritário no Windows; `rg` só se no PATH) e `read_file` (sem recomendar `Serena MCP` enquanto desabilitada em `AI_CAPABILITY_REGISTRY.md`), e consultar **`Context7` MCP** (`context7`) para especificações oficiais.
2. **Validação Estrutural e de Contratos:** verificar metadata, canonical, Open Graph, headings, sitemap, robots e JSON-LD; executar `npm run validate:seo` apenas quando no WEB TEMPLATE.
3. **Auditoria Renderizada:** executar auditoria SEO compatível disponível (`npm run audit:lighthouse` no WEB TEMPLATE ou `lhci`/inspeção HTML em projetos independentes, observando protocolo de loopback `EACCES 127.0.0.1` em `OPERATIONAL_ENVIRONMENT_GUIDE.md`).
**Conclusão:** cada achado documentado com severidade, evidência e recomendação oficial, sem prometer posições de ranqueamento nem inventar dados comerciais.
