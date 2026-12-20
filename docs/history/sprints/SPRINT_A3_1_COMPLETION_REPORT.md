# SPRINT A3.1 COMPLETION REPORT — Agnostic Skills & Landing Page Workflow Hardening

**Projeto:** Agent Framework V2.2 (`web-template` como consumidor possível, sem vínculo obrigatório)  
**Branch:** `main` (nenhum commit automático criado; Sprint A4 não iniciada)  
**Data:** 2026-12-07

---

## 1. Problemas Identificados (Herdados da Sprint A3)

A validação operacional do `/new-landing-page` na Sprint A3 demonstrou na prática cinco pontos de inconsistência e acoplamento residual:

1. **Três skills compartilhadas ainda acopladas ao WEB TEMPLATE e recomendando `Serena`:**
   - `.agents/skills/frontend-implementation/SKILL.md` pressupunha Next.js/React, arquitetura W1, Server Components, `src/content`, `src/config`, `AI_ARSENAL.md` e instruía *"Serena MCP: utilize para busca semântica..."*.
   - `.agents/skills/seo-engineering/SKILL.md` pressupunha `src/config/seo.ts`, `src/lib/seo/`, `npm run validate:seo` e instruía *"Serena MCP: navegue semanticamente..."*.
   - `.agents/skills/performance-engineering/SKILL.md` exigia `npm run validate:performance` e `lighthouserc.json` sem restringir ao boilerplate.
2. **`frontend-implementation` marcada como obrigatória em toda landing page:** tanto `.opencode/commands/new-landing-page.md` quanto `.agents/workflows/new-landing-page.md` incluíam a skill na base obrigatória fixa, gerando conflito e leitura desnecessária de Next.js/React em LPs HTML/CSS/JS puras ou outras stacks.
3. **Comando `/new-landing-page` e Matrix com scripts exclusivos do WEB TEMPLATE:**
   - `.opencode/commands/new-landing-page.md` (item 7) listava `lint`, `typecheck`, `build`, `test:e2e`, `audit:accessibility` e `audit:lighthouse` sem exigir detecção prévia dos comandos reais do projeto.
   - `AI_RESOURCE_SELECTION_MATRIX.md` (linha *Landing Page Leve (Static / PHP)*) listava `validate:static`, `validate:seo` e `validate:security` como essenciais sem condicionar ao boilerplate.
4. **Falta de inspeção condicional explícita para SVGs e diagramas na Fase 6:** na A3, texto cortado dentro de `thermal-diagram.svg` só foi descoberto pela inspeção visual das PNGs, pois overflow HTML e `axe-core` não capturam cortes internos em SVGs.
5. **Pequena desalinhamento comando vs workflow:** na atribuição de fases e na obrigatoriedade implícita de delegação em subagentes.

---

## 2. Arquivos Modificados

| Arquivo | Ação | Finalidade |
|---|---|---|
| [`.agents/skills/frontend-implementation/SKILL.md`](../../../.agents/skills/frontend-implementation/SKILL.md) | Modificado | Separação em Núcleo Agnóstico, Adaptações WEB TEMPLATE e Projetos Independentes; remoção de Serena; zero imposição de Next.js/React |
| [`.agents/skills/seo-engineering/SKILL.md`](../../../.agents/skills/seo-engineering/SKILL.md) | Modificado | Separação em 3 seções; `src/config/seo.ts` e `validate:seo` restritos ao WEB TEMPLATE; remoção de Serena |
| [`.agents/skills/performance-engineering/SKILL.md`](../../../.agents/skills/performance-engineering/SKILL.md) | Modificado | Separação em 3 seções; `validate:performance` e `lighthouserc.json` restritos ao WEB TEMPLATE |
| [`.opencode/commands/new-landing-page.md`](../../../.opencode/commands/new-landing-page.md) | Modificado | `frontend-implementation` condicional; detecção prévia de contexto/scripts; divisão de papéis sem obrigar subagentes |
| [`.agents/workflows/new-landing-page.md`](../../../.agents/workflows/new-landing-page.md) | Modificado | Alinhamento com comando e Matrix; `frontend-implementation` condicional; inspeção condicional de SVGs/diagramas na Fase 6 |
| [`AI_RESOURCE_SELECTION_MATRIX.md`](../../../AI_RESOURCE_SELECTION_MATRIX.md) | Modificado | Nota de princípio agnóstico e linha *Landing Page Leve (Static / PHP)* reescrita por capacidades detectadas |
| [`tests/unit/framework-routing.test.mjs`](../../../tests/unit/framework-routing.test.mjs) | Modificado | Adicionados 10 testes comportamentais da Sprint A3.1 (totalizando 28 testes em 3 suítes) |
| [`SPRINT_A3_1_COMPLETION_REPORT.md`](./SPRINT_A3_1_COMPLETION_REPORT.md) | Criado | Relatório de conclusão da Sprint A3.1 |

---

## 3. Correções Realizadas

1. **Desacoplamento das 3 skills:** todas seguem agora a estrutura **Núcleo Agnóstico -> Adaptações WEB TEMPLATE -> Projetos Independentes**, preservando frontmatter, conhecimento técnico e restrição à `Serena MCP` enquanto `"disabled": true` em `opencode.jsonc`.
2. **Seleção contextual de `frontend-implementation`:** removida da *Base metodológica* fixa em `.opencode/commands/new-landing-page.md` e `.agents/workflows/new-landing-page.md`, passando para *Condicionais* conforme a stack detectada (sem transformar HTML/CSS/JS em stack única nem citar projetos pilotos no núcleo).
3. **Matrix por capacidades:** `AI_RESOURCE_SELECTION_MATRIX.md` recebeu o bloco *Princípio Agnóstico* e substituiu a lista fixa `validate:static` / `validate:seo` / `validate:security` em *Landing Page Leve (Static / PHP)* por seleção orientada a **build disponível**, **testes disponíveis**, **inspeção visual**, **acessibilidade**, **SEO** e **performance**.
4. **Alinhamento comando–workflow:** Fases 1–7, responsabilidades dos 5 papéis (incluindo autorização para o coordenador executar sem obrigar subagentes separados) e momento do `Resource Selection Plan` (Fase 4) totalmente alinhados.
5. **Inspeção condicional de ativos gráficos na Fase 6:** incluída subseção condicional em `new-landing-page.md` cobrindo SVGs autorais, diagramas, ilustrações vetoriais e imagens responsivas (texto cortado, `viewBox`, margens internas, escala, legibilidade e proporção/enquadramento), sem tornar SVG obrigatório.

---

## 4. Comparação entre Instruções Anteriores e Novas

| Área | Antes (Pré-A3.1) | Depois (Pós-A3.1) |
|---|---|---|
| **`frontend-implementation`** | Exigia arquitetura W1, Server Components, `src/content`, `src/config`, `AI_ARSENAL.md` e `Serena MCP` | Núcleo agnóstico sem Next/React/`src/` obrigatórios; W1 isolada em *Adaptações WEB TEMPLATE*; sem `Serena`; *Projetos Independentes* cobre Next, React, HTML/CSS/JS, SSR/SSG |
| **`seo-engineering`** | Assumia `src/config/seo.ts`, `npm run validate:seo` e `Serena MCP` | SEO agnóstico na base; `src/config/seo.ts` e `validate:seo` apenas em *Adaptações WEB TEMPLATE*; suporte a Metadata API ou `<head>` estático em projetos independentes |
| **`performance-engineering`** | Exigia `npm run validate:performance` e `lighthouserc.json` para qualquer projeto | Núcleo focado em CWV, JS por rota vs chunks totais e trade-offs; `validate:performance` restrito ao WEB TEMPLATE; detecção nativa em externos |
| **`/new-landing-page` (`frontend-implementation`)** | Obrigatória na base para toda LP | Condicional à stack (HTML/CSS/JS puro implementa sem instruções de Next.js) |
| **`/new-landing-page` (validação & papéis)** | Citava `build`, `test:e2e`, `audit:*` sem distinguir ambiente e sugeria cadeia fixa de subagentes | Exige detectar scripts reais no projeto antes de executar, restringe `validate:*` ao WEB TEMPLATE e explicita que o coordenador não precisa criar subagentes desnecessários |
| **Matrix (`Landing Page Leve`)** | Listava `validate:static`, `validate:seo`, `validate:security` como essenciais | Orienta por capacidade detectada (build, testes, inspeção visual, A11y, SEO, performance) |
| **Fase 6 (`new-landing-page.md`)** | 10 atributos gerais sem atenção explícita a texto/corte dentro de SVGs | Inclui subseção **condicional** para SVGs autorais, diagramas e imagens (texto cortado, `viewBox`, margens internas, escala, legibilidade e enquadramento) |

---

## 5. Testes Executados e Resultados

Todos os comandos foram executados após as edições das Tarefas 1–6 e encerraram com **exit code 0**:

- `npm run validate:framework`:
  - `Agent Framework V2.2+A1.1 validado: 10 skills base + 2 skills full-stack + 8 skills 21st.dev + 9 skills Higgsfield (29 total), 12 workflows/comandos, 5 papéis consistentes, 5 MCPs configurados`
- `npm run lint` (`eslint .`): **0 erros**
- `npm run typecheck` (`tsc --noEmit`): **0 erros**
- `node --test tests/unit/framework-routing.test.mjs`: **28/28 testes aprovados** (`0` falhas, `0` pulados):
  - `9/9` suíte `Sprint A1 + A1.1 — Consistência Documental, Full-Stack e Cenários A–G`
  - `9/9` suíte `Sprint A2.1 — Operational Hardening & Workflow Refinement`
  - `10/10` suíte `Sprint A3.1 — Agnostic Skills & Landing Page Workflow Hardening`

---

## 6. Verificação de Independência do WEB TEMPLATE

- O núcleo das 6 skills compartilhadas (`frontend-design`, `accessibility-ux`, `quality-assurance`, `frontend-implementation`, `seo-engineering`, `performance-engineering`), o comando/workflow `/new-landing-page` e a `AI_RESOURCE_SELECTION_MATRIX.md` não pressupõem `Next.js`, `React`, `HTML/CSS/JS`, `src/`, `package.json`, scripts `validate:*` nem referenciam o piloto `VERDANTIA`.
- Mantida integralmente a invariante estrutural: **5 agentes canônicos**, **29 skills**, **12 comandos/workflows** e **5 MCPs**.
- Nenhuma alteração foi feita em `src/`, `package.json`, `tsconfig.json`, `eslint.config.mjs` ou `opencode.jsonc` nesta sprint.

---

## 7. Pendências Remanescentes

- **Dependências ambientais externas (não editáveis via framework):** `21st` CLI/MCP aguardando `21st login`; `higgsfield` MCP aguardando OAuth 2.1 (e CLI com restrição de sandbox em `C:\Users\lucas\.config\higgsfield\config.json`); `serena` permanecendo `"disabled": true` no Windows sem Docker/WSL2; bloqueio de loopback `127.0.0.1` no sandbox Windows.
- **Lacuna consciente de agente backend:** mantida fora do escopo para preservar os 5 agentes canônicos.

---

## 8. Veredito Final

**VEREDITO: SPRINT A3.1 APROVADA.**  
O Agent Framework V2.2 encontra-se **agnóstico e consistente** entre skills compartilhadas, comando/workflow `/new-landing-page`, comando/workflow `/init-project`, `AI_CAPABILITY_REGISTRY.md` e `AI_RESOURCE_SELECTION_MATRIX.md`, com cobertura automatizada de **28 testes comportamentais** em regressão contínua.

Aguardando avaliação humana; a Sprint A4 não foi iniciada.
