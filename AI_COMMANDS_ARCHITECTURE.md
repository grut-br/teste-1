# AI COMMANDS ARCHITECTURE — Arquitetura de Comandos e Carregamento Progressivo

Este documento define a arquitetura operacional dos **12 comandos invocáveis** em `.opencode/commands/*.md`, sua relação com o `manager`, os workflows (`.agents/workflows/*.md`), o catálogo operacional ([`AI_CAPABILITY_REGISTRY.md`](./AI_CAPABILITY_REGISTRY.md)) e a matriz contextual ([`AI_RESOURCE_SELECTION_MATRIX.md`](./AI_RESOURCE_SELECTION_MATRIX.md)).

---

## 1. Hierarquia e Fluxo de Execução

```text
Usuário (/comando $ARGUMENTS)
  │
  ▼
Comando (.opencode/commands/<cmd>.md)
  ├─ Define Objetivo, Classificação esperada e Contexto mínimo
  ├─ Aponta para Registro/Matriz + Workflow correspondente
  ▼
Manager (.opencode/agents/manager.md)
  ├─ 1. Detecta contexto (WEB TEMPLATE vs Projeto Independente vs Existente)
  ├─ 2. Executa Pre-flight real de disponibilidade (AI_CAPABILITY_REGISTRY.md)
  ├─ 3. Seleciona recursos via AI_RESOURCE_SELECTION_MATRIX.md (Resource Selection Plan)
  ├─ 4. Carrega APENAS o workflow alvo e as skills pertinentes (sob demanda)
  ▼
Especialistas (.opencode/agents/*) — Delegação sem redundância
  ├─ design-specialist  (direção de arte, referências, mídia autorizada)
  ├─ frontend-specialist (implementação, Context7, adaptação UI, animação seletiva)
  ├─ seo-specialist      (SEO técnico, local, Schema.org, Lighthouse SEO)
  └─ qa-specialist       (Playwright CLI, axe-core, Lighthouse CI, critérios de aceite)
  │
  ▼
Validação + Resource Usage Log + Entregável Final
```

---

## 2. Regras de Carregamento Progressivo (Economia de Tokens)

1. **Comandos são roteadores operacionais, não manuais monolíticos:** nenhum arquivo em `.opencode/commands/` deve duplicar o texto inteiro de skills, ADRs ou workflows. Cada comando carrega por referência.
2. **Camada 0 (sempre ativa):** `FRAMEWORK_INDEX.md` + `.agents/rules/*.md`.
3. **Camada 1 (ao acionar comando):** ler o próprio comando + detectar contexto do projeto (`package.json`, estrutura local). Consultar `PROJECT_STATUS.md` apenas quando o alvo for o WEB TEMPLATE.
4. **Camada 2 (seleção de arsenal):** consultar `AI_CAPABILITY_REGISTRY.md` (pre-flight/fallbacks) e `AI_RESOURCE_SELECTION_MATRIX.md` somente em tarefas `STANDARD`, `COMPLEX` ou `REVIEW` amplas; em `MICRO / Fast Track` (`bugfix` isolado), ler apenas o arquivo-alvo.
5. **Camada 3 (execução especializada):** carregar o workflow em `.agents/workflows/` e somente os `SKILL.md` selecionados (evitar carregar subpastas `references/` de `higgsfield-*` salvo autorização explícita).

---

## 3. Catálogo dos 12 Comandos Principais

| Comando | Classificação | Workflow Alvo | Especialistas Envolvidos | Entradas Principais | Entregáveis |
|---|---|---|---|---|---|
| `/init-project` | `COMPLEX` | `.agents/workflows/init-project.md` | `manager` (+ especialistas conforme stack) | Tipo de projeto, requisitos, restrições | Arquitetura independente, `Resource Selection Plan`, plano de execução |
| `/new-landing-page` | `COMPLEX` | `.agents/workflows/new-landing-page.md` | `manager`, `design-specialist`, `frontend-specialist`, `seo-specialist`, `qa-specialist` | Briefing/referências, perfil/hospedagem | Direção de arte, 7 fases executadas, capturas `320`–`1440px`, LP validada |
| `/new-website` | `COMPLEX` | `.agents/workflows/new-website.md` | Todos os 4 especialistas sob `manager` | Briefing institucional, mapa de páginas | Site multi-página validado + `Resource Selection Plan` |
| `/new-feature` | `STANDARD` | `.agents/workflows/new-feature.md` | `manager`, `frontend-specialist`, `qa-specialist` (+ `design`/`seo` se UI/rota) | Descrição da feature, escopo/restrições | Feature integrada à arquitetura local + testes |
| `/new-page` | `STANDARD` | `.agents/workflows/new-page.md` | `manager`, `frontend-specialist`, `seo-specialist`, `qa-specialist` | Rota, objetivo, conteúdo/metadata | Nova rota integrada + SEO + validação |
| `/new-section` | `STANDARD` | `.agents/workflows/new-section.md` | `manager`, `frontend-specialist`, `design-specialist`, `qa-specialist` | Finalidade da seção, contrato/tokens | Seção responsiva (`320`–`1440px`) + `axe-core` |
| `/bugfix` | `MICRO` ou `STANDARD` | `.agents/workflows/bugfix.md` | `manager`, `frontend-specialist`, `qa-specialist` | Sintoma, reprodução/logs | Causa raiz, correção mínima, teste de regressão |
| `/design-review` | `REVIEW` | `.agents/workflows/design-review.md` | `manager`, `design-specialist`, `qa-specialist` | Rota/UI alvo, briefing/referências | Relatório priorizado com capturas e achados visuais |
| `/seo-audit` | `REVIEW` | `.agents/workflows/seo-audit.md` | `manager`, `seo-specialist`, `qa-specialist` | Rotas/domínio/build | Auditoria técnica SEO + Lighthouse SEO |
| `/performance-audit` | `REVIEW` | `.agents/workflows/performance-audit.md` | `manager`, `qa-specialist` (+ `frontend-specialist` se correção) | Build de produção, rotas alvo | Métricas Lighthouse Desktop/Mobile, CWV lab, recursos |
| `/accessibility-audit` | `REVIEW` | `.agents/workflows/accessibility-audit.md` | `manager`, `qa-specialist` | Rotas renderizadas | Relatório `axe-core` por severidade + checklist manual |
| `/pre-deploy` | `REVIEW` | `.agents/workflows/pre-deploy.md` | `manager`, `qa-specialist`, `seo-specialist` | Perfil de publicação (`Static`/`Runtime`/outro) | Certificação com evidências reais ou lista de bloqueios |

---

## 4. Política Padrão de Fallbacks nos Comandos

- **`serena` indisponível/desabilitado:** nunca recomendar ou acionar; substituir automaticamente por `Select-String` (prioritário no Windows PowerShell; `rg` apenas se disponível no PATH), leitura segmentada (`read_file`) e `tsc --noEmit` quando aplicável.
- **`21st` MCP/CLI sem login (`401`/offline):** substituir exploração/geração externa por alternativas estruturadas locais via `frontend-design` + `design-refinement` + primitivas/CSS do projeto, informando ao usuário que `21st login` é opcional.
- **`higgsfield` MCP desconectado / sandbox bloqueado / sem aprovação de créditos:** nunca presumir disponibilidade no sandbox (`Acesso negado` em `config.json`) e nunca executar geração paga; fora do sandbox usar CLI autenticado **apenas** com autorização explícita de créditos ou adotar ativos do cliente/SVG/CSS.
- **`Playwright`/`lhci`/integrações HTTP bloqueados por loopback (`EACCES 127.0.0.1`) no sandbox Windows:** executar primeiro no sandbox, distinguir bloqueio ambiental de falha funcional, registrar evidência e solicitar autorização controlada fora do sandbox — nunca declarar aprovação sem execução real.
