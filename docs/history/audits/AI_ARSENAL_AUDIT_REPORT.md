# AI ARSENAL AUDIT REPORT — Sprint A1

**Data da auditoria:** 2026-12-06  
**Escopo:** Auditoria integral de descoberta, disponibilidade real, orquestração, skills, MCPs, bibliotecas, CLIs, agentes, workflows, comandos, templates e Knowledge Layer do **Agent Framework V2.2**.  
**Método:** Inspeção direta de arquivos de configuração, código, schemas MCP, execuções reais de CLIs/MCPs e análise de logs/relatórios do ambiente.

---

## 1. Resumo Executivo e Confirmação da Hipótese

A hipótese investigada na Sprint A1 foi **confirmada empiricamente**:

> **O framework V2.2 é disciplinado para executar código dentro do WEB TEMPLATE, mas não possui um sistema operacional eficaz de descoberta de disponibilidade real, seleção contextual, fallback e independência arquitetural.**

Principais falhas descobertas na auditoria real:
1. **Descompasso entre documentação e disponibilidade real:** `opencode.jsonc`, `.agents/roles/`, `.opencode/agents/` e os 11 workflows instruem o uso rotineiro de `Serena MCP` e `21st.dev`, mas na verificação real:
   - `Serena MCP` está **desabilitado** (`"disabled": true` em `opencode.jsonc`, bloqueado por WDAC `os error 4551` no Windows 11 sem Docker/WSL2).
   - `21st` MCP está **desconectado** (aguardando login em `mcp-integrations_21st`, `API_KEY_21ST` ausente) e o CLI `21st` está com **token expirado (`HTTP 401`)**.
   - `higgsfield` MCP está **desconectado** (aguardando OAuth 2.1 em `mcp-integrations_higgsfield`), embora o CLI `higgsfield@1.2.2` esteja autenticado com saldo gratuito limitado.
   - Apenas **`context7`** e **`repomix`** estão conectados e operacionais via MCP neste ambiente.
2. **Comandos de entrada passivos:** Todos os 11 comandos em `.opencode/commands/` são stubs de 1 linha (`Execute o workflow ... para: $ARGUMENTS`), sem pre-flight de disponibilidade, sem matriz de seleção de recursos, sem protocolo para projetos independentes e sem fallbacks.
3. **Acoplamento ao WEB TEMPLATE:** Workflows, comandos, Knowledge Layer e as skills `frontend-implementation` e `seo-engineering` assumem caminhos exclusivos do boilerplate (`src/config/*`, `src/styles/globals.css`, `npm run build:static`), prejudicando projetos independentes (SaaS, ERP, APIs, apps ou projetos existentes).
4. **Lacuna de Direção de Arte e Especialistas:** `new-landing-page.md` (10 linhas) não impõe pesquisa visual, definição formal de direção de arte, exploração alternativa de Hero ou inspeção visual qualitativa. Não há papéis dedicados para **Backend**, **Arquitetura de Sistemas/Dados** e **Segurança Aplicada** (limitado pela invariante de 5 arquivos em `.opencode/agents/`).

---

## 2. Inventário Completo de Skills (27 Skills no Workspace)

As skills do workspace residem em `.agents/skills/<nome>/SKILL.md`, sincronizadas com o formato OpenCode/Antigravity (`frontmatter YAML`). Além delas, o host Antigravity possui 17 skills builtin de sistema em `C:\Users\lucas\.gemini\antigravity\builtin\skills\` (orquestração de host, swarm, plugins, conversas — fora do escopo do repositório).

### 2.1 Skills do Núcleo (10 skills)

| Nome | Localização | Categoria | Especialidade | Capacidades | Entradas | Saídas | Dependências | Acionamento | Restrições | Disponibilidade |
|---|---|---|---|---|---|---|---|---|---|---|
| `Briefing & Strategy` | `.agents/skills/briefing-strategy/SKILL.md` | Estratégia / Descoberta | Negócio, público, oferta e escopo | Identificar fatos/lacunas, mapa de páginas, requisitos e riscos | Solicitação do usuário, docs existentes | Briefing estruturado, lacunas e perguntas | Nenhuma obrigatória | Sob demanda pelo `manager` | Proibido inventar prova social, números ou diferenciais | **Instalada e utilizável** (12 linhas; rasa para SaaS/ERP complexos) |
| `Copywriting` | `.agents/skills/copywriting/SKILL.md` | Conteúdo / Conversão | Mensagens comerciais e CTAs | Estruturar proposta de valor, benefícios, objeções, CTAs e FAQ | Briefing aprovado, público, oferta | Mapa de mensagens e copy marcada para aprovação | `briefing-strategy` | Sob demanda pelo `manager` | Proibido inventar depoimentos, certificações ou claims | **Instalada e utilizável** (12 linhas) |
| `Frontend Design` | `.agents/skills/frontend-design/SKILL.md` | Direção de Arte / UI | Identidade visual, composição, paleta e ativos | Definir direção visual, tipografia, layout e coordenar assets | Briefing, referências, público | Decisões visuais, paleta, tipografia, alternativas | `21st-ui-explore` (opc.), `higgsfield` MCP (opc./custo) | Sob demanda (`design-specialist`) | Não impor estilo fixo; Higgsfield exige autorização explícita | **Instalada e utilizável** (16 linhas; depende de fluxo de workflow para rigor visual) |
| `Design Refinement` | `.agents/skills/design-refinement/SKILL.md` | Crítica Visual / UX | Hierarquia, ritmo, tipografia, grid e acabamento | Auditar interface contra briefing e apontar defeitos visuais | Briefing, UI implementada / capturas | Lista priorizada de melhorias visuais | `design-specialist`, Playwright/capturas (rec.) | Em `design-review` | Não reescrever produto sem autorização | **Instalada e utilizável** (10 linhas; sem checklist visual concreto embutido) |
| `Motion Design` | `.agents/skills/motion-design/SKILL.md` | Animação / Interação | Microinterações e movimento acessível | Selecionar entre CSS nativo, GSAP, Motion e Rive | Escopo visual, requisitos de interação | Estratégia e regras de movimento | `Context7` (APIs), `AI_ARSENAL.md` | Somente quando movimento agregar valor | Não instalar múltiplas libs redundantes; obrigatório `prefers-reduced-motion` | **Instalada e utilizável** (21 linhas) |
| `Frontend Implementation` | `.agents/skills/frontend-implementation/SKILL.md` | Engenharia Frontend | React/Next.js, Server Components e conversão | Implementar páginas/componentes responsivos e seguros | Briefing/direção visual, contratos | Código React/Next.js validado (`lint`, `typecheck`, `build`) | `Context7`, `Serena` (opc.), `21st` (opc.) | Pelo `frontend-specialist` | **Acoplada ao WEB TEMPLATE** (`src/content`, `src/config`, `src/styles/globals.css`, W1) | **Instalada e utilizável** (19 linhas; requer adaptação em projetos externos) |
| `SEO Engineering` | `.agents/skills/seo-engineering/SKILL.md` | SEO Técnico / Semântico | Metadata, Schema.org, sitemap, robots | Auditar e implementar SEO técnico, local e semântico | Rotas, domínio, dados reais do negócio | Metadados, JSON-LD, sitemap/robots, relatório SEO | `Context7`, `Serena` (opc.), `lhci`, `validate:seo` | Pelo `seo-specialist` | **Acoplada ao WEB TEMPLATE** (`src/config/seo.ts`, `src/lib/seo/`); nunca prometer ranking | **Instalada e utilizável** (16 linhas) |
| `Accessibility & UX` | `.agents/skills/accessibility-ux/SKILL.md` | Acessibilidade / UX | WCAG 2.2 AA, teclado, foco, contraste | Executar auditoria estrutural e `axe-core` + checklist manual | Rotas renderizadas, DOM, CSS | Relatório por severidade (`critical`..`minor`) | `Playwright`, `@axe-core/playwright`, `validate:accessibility` | Por `qa-specialist` / `frontend-specialist` | Nunca declarar conformidade total só com `axe-core` | **Instalada e utilizável** (14 linhas) |
| `Performance Engineering` | `.agents/skills/performance-engineering/SKILL.md` | Performance / CWV | Orçamento de bundle, LCP/CLS/TBT, Lighthouse | Medir recursos críticos, JS/CSS e Core Web Vitals lab | Build de produção, `lighthouserc.json` | Diagnósticos concretos e trade-offs | `lhci`, `validate:performance` | Por `qa-specialist` / `performance-audit` | Não instalar libs pesadas sem necessidade; medir antes de otimizar | **Instalada e utilizável** (14 linhas) |
| `Quality Assurance` | `.agents/skills/quality-assurance/SKILL.md` | QA / Verificação | Testes E2E, acessibilidade e Lighthouse | Executar `lint`, `typecheck`, builds, `test:e2e`, `audit:accessibility`, `audit:lighthouse` | Artefatos construídos e critérios de aceite | Evidências reproduzíveis e aprovação/reprovação | Playwright CLI, `axe-core`, `lhci` | Pelo `qa-specialist` | Somente leitura em revisões; build aprovado não basta | **Instalada e utilizável** (15 linhas) |

### 2.2 Skills Oficiais `21st.dev` (8 skills)

Todas em `.agents/skills/21st-*/SKILL.md`, com frontmatter válido e instruções ricas (50–354 linhas).

| Nome | Localização | Categoria | Especialidade | Capacidades | Entradas | Saídas | Dependências | Acionamento | Restrições | Disponibilidade |
|---|---|---|---|---|---|---|---|---|---|---|
| `21st-ui-explore` | `.agents/skills/21st-ui-explore/SKILL.md` | Exploração Visual / UI | Comparar 3 direções distintas de UI | Pesquisar referências e estruturar 3 alternativas comparáveis | Contexto do produto, `.21st/design.json` | Comparativo de direções e recomendação | `21st` CLI/MCP (para busca/preview) ou implementação local | Quando direção visual está aberta ("show me three directions") | `21st generate` exige `aiGenerationEnabled` + créditos | **Instalada; 21st CLI retorna 401 e MCP desconectado** (usável apenas como contrato metodológico local até reautenticação) |
| `21st-ui-build` | `.agents/skills/21st-ui-build/SKILL.md` | Implementação UI | Construir/alterar UI alinhada ao projeto | Pesquisar, reutilizar tokens/componentes e rodar `21st review` | Rota alvo, tokens, direção selecionada | Código UI adaptado + decisão em `.21st/design.json` | `21st` CLI/MCP, tokens do projeto | Quando direção visual já foi definida | Não colar HTML solto; sem `generate` sem acesso AI | **Instalada; busca/review no 21st bloqueados por auth 401/MCP offline** |
| `21st-ui-review` | `.agents/skills/21st-ui-review/SKILL.md` | Auditoria UI | Revisão determinística e UX/A11y | Rodar `21st review` e classificar defeitos por severidade | Caminho dos arquivos UI, `.21st/design.json` | Lista de achados com arquivo/linha e fixes seguros | `21st` CLI (`review`) | Em auditorias de UI | Não redesenhar silenciosamente | **Instalada; depende de `21st` CLI operacional** |
| `21st-cli-use` | `.agents/skills/21st-cli-use/SKILL.md` | Catálogo / CLI | Buscar/instalar componentes e temas do 21st | `search`, `logo`, `get`, `theme`, `add` via CLI | Query de componente/tema/logo | Código React/shadcn ou CSS | `@21st-dev/cli` (`21st`) | Pesquisa de UI/SVG | `get` tem quota diária; `search`/`get` exigem sessão válida (`logo` funciona sem login) | **Instalada; `21st logo` sem login; `usage/get` falham com 401 até `21st login`** |
| `21st-ai` | `.agents/skills/21st-ai/SKILL.md` | Prototipação AI | Sketch, iteração e extração via 21st AI | `21st generate`, `iterate`, `take` | Prompt + `--context` | Takes e código exportado | `21st` CLI autenticado + `aiGenerationEnabled` | Quando usuário pede sketch via 21st AI | Consome créditos AI; **indisponível sem `aiGenerationEnabled`/login** | **Instalada; indisponível por HTTP 401** |
| `21st-design-sync` | `.agents/skills/21st-design-sync/SKILL.md` | Publicação de Tema | Publicar tokens CSS como tema na comunidade 21st | Ler CSS vars e executar `21st publish-theme` | Tokens CSS locais (`globals.css`) | Tema publicado em 21st.dev | `21st` CLI autenticado | Apenas se usuário pedir para publicar tema | Publica externamente (ação irreversível/pública sem confirmação) | **Instalada; fora do escopo padrão e exige login** |
| `21st-registry` | `.agents/skills/21st-registry/SKILL.md` | Registro / Perfil | Publicar/gerenciar componentes e perfil bento | Publicar/editar/remover itens e perfil | Código de componente/demo | Item publicado no registry 21st | `21st` CLI autenticado | Apenas sob pedido explícito de publicação | Publicação externa; exige login | **Instalada; fora do escopo padrão e exige login** |
| `21st-video` | `.agents/skills/21st-video/SKILL.md` | Vídeo / Motion | Criar/editar vídeos Remotion via 21st MCP | `video_create_project`, `video_apply_ops`, `video_export` | Produto/repo + brief de vídeo | Projeto e export de vídeo | **21st MCP conectado** | Apenas quando usuário pedir vídeo via 21st | Exige 21st MCP ativo e autenticado | **Instalada; indisponível (21st MCP desconectado)** |

### 2.3 Skills Oficiais `Higgsfield` (9 skills)

Todas em `.agents/skills/higgsfield-*/SKILL.md` (versão `0.14.0`, 13–325 linhas + `references/` e `scripts/` Python/Shell). Possuem **alta pegada de contexto** (ex.: `higgsfield-websites` + `higgsfield-brandkit` têm dezenas de milhares de tokens em `references/`).

| Nome | Localização | Categoria | Especialidade | Capacidades | Entradas | Saídas | Dependências | Acionamento | Restrições | Disponibilidade |
|---|---|---|---|---|---|---|---|---|---|---|
| `higgsfield-brandkit` | `.agents/skills/higgsfield-brandkit/SKILL.md` | Brand System | Identidade visual completa e brandbook PPTX/PDF | Paletas, logos SVG, mockups, packaging, brandbooks | Brief de marca, assets oficiais | Sistema visual e arquivos brandbook | `higgsfield` CLI + Python scripts | Apenas quando usuário pedir brandkit/identidade via Higgsfield | Consome créditos em geração de mídia; não entrega Figma/PSD | **Instalada; `higgsfield` CLI autenticado (10 créditos no plano free); MCP offline** |
| `higgsfield-generate` | `.agents/skills/higgsfield-generate/SKILL.md` | Mídia Generativa | Imagens, vídeos, áudio, 3D/GLB e Marketing Studio | Gerar/editar/animar mídia via modelos Higgsfield | Prompt, imagens/referências, modelo | Ativos de mídia gerados | `higgsfield` CLI ou MCP | Somente com autorização explícita do usuário | Consome créditos; proibido em testes | **Instalada; CLI autenticado (créditos limitados); MCP offline** |
| `higgsfield-product-photoshoot` | `.agents/skills/higgsfield-product-photoshoot/SKILL.md` | Fotografia de Produto | Fotos de produto, lifestyle, banners e anúncios | 10 modos de photoshoot via GPT Image 2 | Foto do produto + modo/cena | Imagens comerciais de produto | `higgsfield` CLI | Pedido explícito para foto de produto | Consome créditos; não freehand prompt | **Instalada; CLI autenticado; exige aprovação de créditos** |
| `higgsfield-marketplace-cards` | `.agents/skills/higgsfield-marketplace-cards/SKILL.md` | E-commerce / Listing | Cards e A+ content para marketplaces | Main image, cards secundários e infográficos | Produto + plataforma alvo | Cards prontos para marketplace | `higgsfield` CLI | Pedido explícito de imagens de marketplace | Consome créditos | **Instalada; CLI autenticado; exige aprovação de créditos** |
| `higgsfield-youtube-thumbnail` | `.agents/skills/higgsfield-youtube-thumbnail/SKILL.md` | Social / Capas | Thumbnails YouTube e capas verticais | Conceito information-gap + Nano Banana Pro + Seedream | Tema do vídeo, até 3 faces/logos | Thumbnails de alta taxa de clique | `higgsfield` CLI | Pedido explícito de capa/thumbnail | Consome créditos | **Instalada; CLI autenticado; exige aprovação de créditos** |
| `higgsfield-faceless-video` | `.agents/skills/higgsfield-faceless-video/SKILL.md` | Vídeo Narrado | Explainers, documentários e histórias narradas | Pipeline script→voz→cenas→ffmpeg | Roteiro/tema, duração | Vídeo narrado completo | `higgsfield` CLI + bash/python scripts | Pedido explícito de vídeo faceless | Consome créditos; scripts `.sh`/Python dependentes de ambiente | **Instalada; CLI autenticado; exige aprovação e runtime compatível** |
| `higgsfield-video-explainer` | `.agents/skills/higgsfield-video-explainer/SKILL.md` | Compatibilidade | Compatibilidade legada de explainer | Encaminha fluxos legados de explainer | Solicitação explícita legada | Redirecionamento/execução | `higgsfield` CLI | Apenas invocação explícita | Não usar para novos pedidos | **Instalada (legado)** |
| `higgsfield-soul-id` | `.agents/skills/higgsfield-soul-id/SKILL.md` | Identidade Facial | Treinar modelo Soul de face para consistência | Treinar Soul Character e gerar `reference_id` | Fotos de referência da pessoa | `reference_id` reutilizável | `higgsfield` CLI | Pedido explícito de avatar/digital twin | Consome créditos; exige consentimento de imagem | **Instalada; CLI autenticado; exige aprovação** |
| `higgsfield-websites` | `.agents/skills/higgsfield-websites/SKILL.md` | Plataforma Externa | Criar/publicar sites/apps/games na infra Cloudflare do Higgsfield | `higgsfield website` (React 19 + TanStack Start + Workers) + game art 2D/3D | Pedido explícito para usar plataforma Higgsfield | App/site hospedado no Higgsfield | `higgsfield` CLI | Apenas quando alvo for infraestrutura Higgsfield (conflita com Next.js/WEB TEMPLATE se não filtrado!) | Stack própria incompatível com Next.js Static Export | **Instalada; CLI autenticado; risco de conflito arquitetural se carregada sem critério** |

---

## 3. Inventário Real de MCPs

Diferenciação rigorosa entre configuração declarada e capacidade efetivamente utilizável neste ambiente (verificado em `2026-12-06`):

| Servidor MCP | Configurado em | Estado de Conexão | Ferramentas Descobertas | Evidência Real Observada | Estado Operacional | Restrições / Problemas Identificados |
|---|---|---|---|---|---|---|
| **`context7`** (também exposto como `mcp-integrations_context7`) | `opencode.jsonc`, `.agents/plugins/mcp-integrations/mcp_config.json`, `~/.gemini/config/mcp_config.json` | **Conectado** | `resolve-library-id`, `query-docs` | `call_mcp_tool(context7, resolve-library-id, "next.js")` retornou `/vercel/next.js` (8566 snippets) | **Efetivamente utilizável** | **Duplicado** no Antigravity (`context7` e `mcp-integrations_context7`). |
| **`repomix`** (também exposto como `mcp-integrations_repomix`) | `opencode.jsonc`, `.agents/plugins/mcp-integrations/mcp_config.json`, `repomix.config.json` | **Conectado** | `pack_codebase`, `read_repomix_output`, `grep_repomix_output`, `pack_remote_repository`, `generate_skill`, `attach_packed_output` | `call_mcp_tool(repomix, pack_codebase)` executou com sucesso (`outputId: f9ffdf757c4dcc25`, 294 arquivos, 491.644 tokens) | **Efetivamente utilizável** | **Duplicado** (`repomix` e `mcp-integrations_repomix`). `repomix.config.json` inclui `.agents/**/*` (infla para ~491k tokens com `references/` da Higgsfield quando não filtrado). |
| **`21st`** (`mcp-integrations_21st`) | `opencode.jsonc` (`API_KEY_21ST`), `.agents/plugins/mcp-integrations/mcp_config.json` | **Não conectado (aguardando login)** | 51 schemas locais em `~/.gemini/antigravity/mcp/21st/*.json` (`search`, `get_component`, `get_theme`, `get_usage`, `search_logo`, `video_*`, etc.) | `list_plugin_accounts` reportou `mcp-integrations_21st: needs the user to sign in`; `API_KEY_21ST` não definida; CLI `21st usage --json` falhou com `HTTP 401` | **Indisponível para busca/get/AI** (apenas `21st logo` não requer login) | `mcp_config.json` do plugin não declara header de API key; sessão local do CLI expirou; erro `UV_HANDLE_CLOSING` no CLI Windows ao falhar 401. |
| **`higgsfield`** (`mcp-integrations_higgsfield`) | `opencode.jsonc`, `.agents/plugins/mcp-integrations/mcp_config.json` | **Não conectado (aguardando OAuth 2.1)** | Nenhuma ferramenta MCP ativa descoberta no host | `list_plugin_accounts` reportou `mcp-integrations_higgsfield: needs the user to sign in` | **MCP indisponível** (fallback: CLI `higgsfield@1.2.2` está autenticado no plano gratuito com saldo limitado) | Exige OAuth no painel de plugins para usar via MCP; qualquer geração consome créditos e requer autorização explícita. |
| **`serena`** | `opencode.jsonc` (`"disabled": true`), `.agents/plugins/mcp-integrations/mcp_config.json` (sem `disabled`) | **Desabilitado / Não conectado** | Nenhuma | Configurado como `"disabled": true` em `opencode.jsonc`; WDAC (`os error 4551`) no Windows 11 sem Docker/WSL2 impede execução via `uvx` | **Indisponível** | **Inconsistência crítica:** `mcp_config.json` ainda declara `serena`, e os 5 agentes + maioria dos workflows ainda instruem seu uso sem fallback! |

---

## 4. Inventário de Bibliotecas, Dependências e CLIs

### 4.1 Dependências do Repositório (`package.json`) e CLIs do Ambiente

| Recurso | Local / Versão | Categoria | Classificação (Seção 3.3) | Observações |
|---|---|---|---|---|
| `next` | `16.4.6` (`dependencies`) | Framework Web / SSR / Static Export | **1. Instalada e utilizada** | Base do projeto WEB TEMPLATE; Turbopack `workerThreads`. |
| `react` / `react-dom` | `19.3.1` (`dependencies`) | Interface / UI | **1. Instalada e utilizada** | Server Components por padrão. |
| `tailwindcss` / `@tailwindcss/postcss` | `4.3.5` (`devDependencies`) | Estilização CSS | **1. Instalada e utilizada** | Usado via `@import "tailwindcss";` e tokens em `globals.css`. |
| `typescript` / `@types/*` | `6.0.3` / `26.6.6` / `19.3.0` | Tipagem / Segurança de tipos | **1. Instalada e utilizada** | `npm run typecheck` (`tsc --noEmit`). |
| `@playwright/test` | `^1.65.0` (`devDependencies`) | Testes E2E / Responsividade | **1. Instalada e utilizada** | `npm run test:e2e`, `scripts/inspect-responsiveness.mjs`, Chrome local. |
| `@axe-core/playwright` | `^4.14.0` (`devDependencies`) | Auditoria de Acessibilidade | **1. Instalada e utilizada** | `npm run audit:accessibility` (WCAG 2.2 AA). |
| `eslint` / `eslint-config-next` | `^9.39.5` / `^16.4.6` (`devDependencies`) | Lint / Qualidade estática | **1. Instalada e utilizada** | `npm run lint` (`eslint@9` com aviso de EOL futuro). |
| `@lhci/cli` (`lhci`) | `0.16.0` (Global CLI) | Performance / CWV / SEO Lab | **3. Disponível por outra ferramenta** | Acionado por `npm run audit:lighthouse` e `lighthouserc.json`. |
| `repomix` | `1.19.0` (Global CLI + MCP) | Empacotamento de contexto | **3. Disponível por outra ferramenta** | Operacional tanto via CLI quanto via MCP. |
| `higgsfield` | `1.2.2` (Global CLI) | Geração de mídia / brandkit | **3. Disponível por outra ferramenta** | Autenticado (free plan, créditos limitados); usar só com aprovação. |
| `21st` (`@21st-dev/cli`) | Global CLI | Catálogo UI / logos SVG / review | **3. Disponível (parcial — 401)** | `21st logo` funciona sem auth; `search`/`get`/`usage` exigem `21st login`. |
| `uv` / `uvx` | `0.10.11` (Global CLI) | Executor Python (Serena) | **2. Instalada, sem uso efetivo** | Bloqueado para `serena` no Windows 11 por WDAC sem Docker. |

### 4.2 Bibliotecas Seletivas e Lacunas para Projetos Independentes

| Biblioteca / Domínio | Estado no Ambiente | Classificação (Seção 3.3) | Cenário de Uso e Restrições |
|---|---|---|---|
| **CSS Nativo (`transform` / `opacity`)** | Já incluso em `src/styles/globals.css` | **1. Instalada e utilizada** | Padrão para sites leves, hover, foco, transições simples e hospedagem estática. |
| **`gsap` (+ ScrollTrigger)** | Não instalada (`AI_ARSENAL.md`) | **4. Não instalada, recomendável em cenários específicos** | Landing pages de alto impacto com timelines/scroll-driven; consultar `Context7` antes. |
| **`motion` (Framer Motion)** | Não instalada (`AI_ARSENAL.md`) | **4. Não instalada, recomendável em cenários específicos** | Microinterações declarativas React, `AnimatePresence`, `layoutId`. |
| **`@rive-app/react-canvas`** | Não instalada (`AI_ARSENAL.md`) | **4. Não instalada, recomendável em cenários específicos** | Ilustrações vetoriais interativas com máquinas de estado. |
| **3D / WebGL (`three`, `@react-three/fiber`)** | Não instalada / não documentada | **4. Recomendável só sob demanda 3D explícita** | **Lacuna atual:** não há guia de orçamento/fallback WebGL no framework; evitar em sites leves. |
| **Gráficos (`recharts` / `echarts`)** | Não instalada | **4. Recomendável apenas em Dashboards/SaaS/ERPs** | Projetos independentes de dados; evitar em landing pages simples. |
| **Validação / Forms (`zod`, `react-hook-form`)** | Não instalada (validação manual em `src/lib/conversion/validation.ts`) | **4. Recomendável em SaaS/APIs/formulários complexos** | Boilerplate usa validação manual leve; SaaS/APIs independentes podem adotar `zod` + OpenAPI. |
| **Backend / DB / Auth (Prisma/Drizzle, Auth.js, Vitest)** | Não instalada (fora do escopo do boilerplate) | **4. Recomendável em SaaS/ERPs/APIs independentes** | **Lacuna atual:** nenhum catálogo operacional orientava seleção de stack para projetos fora do WEB TEMPLATE. |
| **Múltiplas libs de animação juntas (`gsap` + `motion` + `rive`)** | Proibida por padrão | **5. Não recomendada para o contexto atual** | Redundância e excesso de JS sem justificativa arquitetural. |

---

## 5. Avaliação dos Agentes e Especialistas

Existem **5 papéis canônicos** em `.opencode/agents/*.md`, espelhados em `opencode.jsonc` (`agents.*`) e em `.agents/roles/*.md`.  
**Restrição estrutural encontrada:** `scripts/validate-agent-framework.mjs` (linha 74) impõe `readdirSync(".opencode/agents").length === 5`.

| Capacidade Especializada | Cobertura Atual nos 5 Papéis | Avaliação / Lacuna |
|---|---|---|
| **Orquestração (`manager`)** | Sim (`.opencode/agents/manager.md`) | **Parcial:** não consulta catálogo de disponibilidade real (pre-flight), não define `Resource Selection Plan`, não detecta projetos independentes do WEB TEMPLATE e assume `Serena` ativo. |
| **Direção de Arte** | `design-specialist` | **Fraca na prática:** o agente existe, mas os workflows não impõem pesquisa visual, exploração de Hero ou critérios qualitativos antes de codificar. |
| **UI / UX** | `design-specialist` + `qa-specialist` + `frontend-specialist` | **Adequada quando combinada**, porém sem matriz clara de quando acionar `21st-ui-explore` / `design-refinement` vs `accessibility-ux`. |
| **Motion Design** | `frontend-specialist` + `design-specialist` | **Documentada em `motion-design` e `AI_ARSENAL.md`**, mas sem etapa formal no workflow de landing page para decidir se há movimento além de CSS nativo. |
| **Frontend** | `frontend-specialist` | **Forte no WEB TEMPLATE**, mas acoplada a `src/config/*`, `src/content/` e cita `Serena`/`21st` sem fallback. |
| **SEO / Performance / QA** | `seo-specialist`, `qa-specialist` | **Sólida**, com Playwright CLI, `axe-core` e `lhci` reais; precisa apenas de fallback para `Serena` indisponível e nota de `next dev` vs produção. |
| **Backend / APIs** | **Nenhuma** | **Lacuna crítica para projetos independentes (SaaS, ERP, APIs).** Não há agente nem skill de backend/modelagem de APIs. |
| **Arquitetura de Sistemas / Dados** | **Nenhuma** | **Lacuna crítica para projetos independentes.** Apenas arquitetura de frontend estático do WEB TEMPLATE. |
| **Segurança Aplicada (Auth/RBAC/Backend)** | **Parcial (headers/CSP estática)** | **Lacuna para SaaS/APIs:** cobertura limitada a headers/CSP/PII frontend; falta guia para auth, RBAC, rate-limit e validação de entrada server-side. |

**Decisão incremental (respeitando a invariante V2.2):** Na Sprint A1, mantemos exatamente os 5 papéis em `.opencode/agents/` (para preservar `validate:framework` e compatibilidade V2.2), evoluindo o `manager` para atuar como orquestrador arquitetural em projetos independentes via `Context7` + `init-project.md` + `AI_RESOURCE_SELECTION_MATRIX.md`, e registrando formalmente em ADR a proposta de expansão futura para `backend-specialist` / `security-architect` caso projetos full-stack recorrentes exijam subagentes dedicados.

---

## 6. Inventário de Workflows, Comandos, Templates e Knowledge Layer

### 6.1 Comandos (`.opencode/commands/`) — 11 arquivos
Todos seguem o formato:
```markdown
---
description: ...
agent: manager
---
Execute o workflow `.agents/workflows/<nome>.md` para: $ARGUMENTS
```
**Problema:** Nenhum comando informa contexto obrigatório, critérios de seleção de recursos, pre-flight de ferramentas, regra de independência do WEB TEMPLATE ou fallback. E **falta o comando `init-project`**.

### 6.2 Workflows (`.agents/workflows/`) — 11 arquivos
- Criação/Evolução: `new-website.md`, `new-landing-page.md`, `new-page.md`, `new-section.md`, `new-feature.md`.
- Revisão/Auditoria/Entrega: `design-review.md`, `seo-audit.md`, `performance-audit.md`, `accessibility-audit.md`, `bugfix.md`, `pre-deploy.md`.
- **Problemas encontrados:**
  1. `new-landing-page.md` (10 linhas) pula pesquisa visual, direção de arte, exploração alternativa de layout e inspeção visual antes de concluir.
  2. Todos citam `Serena MCP` e/ou `21st.dev` como se estivessem disponíveis, sem mecanismo de fallback.
  3. Não há workflow para inicializar projetos fora do WEB TEMPLATE (`init-project.md`).

### 6.3 Templates (`src/starter-kits/`) — 5 contratos
- `institutional`, `landing`, `clinic`, `professional`, `local-business` em `src/starter-kits/catalog.ts` + compositor `StarterKitPage.tsx`.
- **Limitação:** Úteis como referência estrutural e acelerador para sites/LPs no WEB TEMPLATE, mas não devem ser impostos a SaaS, ERPs, APIs ou projetos externos existentes.

### 6.4 Knowledge Layer (`.ai-workspace/knowledge/`) — 9 arquivos
`accessibility`, `architecture`, `content`, `conversion`, `deployment`, `design`, `frontend`, `performance`, `seo` (6–10 linhas cada).
- **Diagnóstico:** Úteis como lembretes curtos, mas sobrepõem parcialmente as 10 skills nucleares e estão fortemente acoplados ao WEB TEMPLATE (`src/content/`, `out/`, Hostinger). Não devem ser duplicados nem apagados na A1; referenciá-los somente quando o projeto for o WEB TEMPLATE.

---

## 7. Diagnóstico Consolidado (Problemas Encontrados)

1. **Recursos duplicados:**
   - Servidores MCP `context7` e `repomix` aparecem duplicados no Antigravity (nativos `context7`/`repomix` e via plugin `mcp-integrations_*`).
   - Definições de papéis aparecem em três locais (`.opencode/agents/*.md`, `opencode.jsonc` e `.agents/roles/*.md`), exigindo sincronia rigorosa.
   - Parte do conteúdo da Knowledge Layer (`.ai-workspace/knowledge/*/README.md`) se sobrepõe às 10 skills nucleares.
2. **Recursos mal configurados ou desatualizados:**
   - `.agents/plugins/mcp-integrations/mcp_config.json` declara `serena` ativo, enquanto `opencode.jsonc` o mantém `"disabled": true`.
   - `.agents/plugins/mcp-integrations/mcp_config.json` declara `21st` sem header de autenticação e a sessão CLI de `21st` está expirada (`HTTP 401`).
   - `repomix.config.json` inclui `.agents/**/*`, fazendo um `pack_codebase` incluir arquivos pesados de `references/` (`higgsfield-websites` / `higgsfield-brandkit`, ~491k tokens totais).
3. **Recursos subutilizados ou sem orquestração:**
   - `context7` e `repomix` funcionam, mas os comandos de entrada não orientam quando chamá-los com precisão nem como evitar excesso de tokens no `repomix`.
   - `21st-ui-explore`, `21st-ui-review` e `design-refinement` não estavam encadeados no workflow de landing pages.
4. **Lacunas críticas de sistema operacional:**
   - Ausência de catálogo operacional vivo com **Pre-flight + Fallback** (`AI_CAPABILITY_REGISTRY.md`).
   - Ausência de **Matriz de Seleção Contextual** (`AI_RESOURCE_SELECTION_MATRIX.md`).
   - Ausência de **Workflow/Comando de Inicialização Independente** (`init-project`).
   - Ausência de **Arquitetura de Comandos** (`AI_COMMANDS_ARCHITECTURE.md`) e comandos operacionais enxutos.
