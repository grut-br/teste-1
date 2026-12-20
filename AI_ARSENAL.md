# AI ARSENAL — Visão Arquitetural de Ferramentas (Referência Histórica V2.2)

> **Aviso de Precedência (Sprint A1.1 / A4):** Este documento registra o desenho conceitual original da evolução V2.2 (histórico arquitetural). Para verificar **disponibilidade real**, estado de conexão/autenticação, **pre-flight**, contagem atualizada (**29 skills** / **5 viewports**) e **fallbacks obrigatórios**, consulte sempre [`AI_CAPABILITY_REGISTRY.md`](./AI_CAPABILITY_REGISTRY.md) e [`OPERATIONAL_ENVIRONMENT_GUIDE.md`](./OPERATIONAL_ENVIRONMENT_GUIDE.md).

Este documento consolida as camadas conceituais de ferramentas externas, servidores MCP, CLIs de
qualidade e bibliotecas seletivas do **WEB TEMPLATE Framework V2.2**, separando
claramente infraestrutura do ambiente de desenvolvimento e dependências de
runtime de projetos específicos.

---

## 1. Separação de Camadas Arquiteturais

1. **Ferramentas Globais do Ambiente:** `@21st-dev/cli` (`21st`), `@higgsfield/cli` (`higgsfield`), `repomix`, `@lhci/cli` (`lhci`), `uv` / `uvx`, `serena-agent`. Não entram no `package.json` do site.
2. **Servidores MCP para Agentes:** `21st`, `higgsfield`, `context7`, `repomix`, `serena`. Configurados em `opencode.jsonc`, `.agents/plugins/mcp-integrations/mcp_config.json` e `~/.gemini/config/mcp_config.json`.
3. **Skills e Instruções Sob Demanda (snapshot histórico V2.2):** na criação original em V2.2 eram 10 skills do núcleo + 8 `21st-*` + 9 `higgsfield-*` (27 skills); a partir da Sprint A1.1 o catálogo atual possui **12 skills do núcleo/full-stack + 8 `21st-*` + 9 `higgsfield-*` (29 skills no total)**.
4. **Ferramentas de Teste e Auditoria (`devDependencies`):** `@playwright/test`, `@axe-core/playwright`, `eslint`, `typescript`. Exclusivas de desenvolvimento/CI (`npm audit --omit=dev` permanece com 0 pacotes de teste no bundle).
5. **Bibliotecas de Execução por Projeto (Seletivas, NÃO instaladas no boilerplate):** `gsap`, `motion`, `@rive-app/react-canvas`. Instaladas somente quando o briefing de um cliente exigir.

---

## 2. Inteligência de Código, Documentação e Contexto (Context7 vs Serena vs Repomix)

Não utilize estas três ferramentas de forma redundante. Cada uma resolve um problema distinto:

| Ferramenta | Tipo / Endpoint | Função Principal | Quando Usar | Quando NÃO Usar | Agentes Principais |
|---|---|---|---|---|---|
| **Context7** | MCP Remoto (`https://mcp.context7.com/mcp`) | Recuperação de documentação técnica oficial e atualizada por versão (`resolve-library-id` → `query-docs`). | Dúvidas sobre APIs do Next.js 16, React 19, Tailwind v4, TypeScript, Playwright, GSAP, Motion ou Rive. | Tarefas triviais, refatorações puras de lógica interna ou carregamento de manuais inteiros. | `frontend-specialist`, `design-specialist`, `seo-specialist`, `qa-specialist` (sob direção do `manager`). |
| **Serena** | MCP Local (`uvx ... serena start-mcp-server`) | Compreensão semântica do código via LSP (busca de símbolos, definições, referências e edições localizadas). | Investigar relações entre módulos, localizar onde tipos/componentes são referenciados sem ler arquivos inteiros. | Microtarefas em arquivo único já conhecido ou como substituto de `typecheck` e testes. | `frontend-specialist`, `seo-specialist`, `qa-specialist`, `manager`. |
| **Repomix** | CLI (`repomix`) e MCP Local (`repomix --mcp`) | Empacotamento estruturado e seguro (XML/Markdown com Secretlint) de subconjuntos do repositório. | Auditorias arquiteturais amplas, revisões que atravessam múltiplas pastas (`--include "src/**"`). | Nunca empacotar o repositório inteiro automaticamente em toda tarefa; nunca incluir `.env` ou segredos. | Acionado sob decisão do `manager`. |

---

## 3. Descoberta de UI e Produção Visual (21st.dev e Higgsfield)

| Ferramenta | Tipo / Endpoint | Função Principal | Regras de Governança e Custos | Agente Autorizado |
|---|---|---|---|---|
| **21st.dev** | MCP (`https://21st.dev/api/mcp`) + CLI (`21st`) | Pesquisa de componentes, temas, logos SVG e referências de interface. | Definir direção visual e consultar tokens locais primeiro; adaptar ao Design System; não adicionar dependências desnecessárias. Pesquisa é gratuita; `get` tem quota diária; `generate` consome créditos AI. | `frontend-specialist` e `design-specialist`. |
| **Higgsfield** | MCP (`https://mcp.higgsfield.ai/mcp`) via OAuth | Geração e tratamento de imagens e vídeos (upscale, remoção de fundo, expansão). | **Consome créditos da conta.** Exige **autorização explícita do usuário** antes de qualquer operação. Proibido executar em testes automatizados ou sem aprovação. | `design-specialist` (Visual / Creative Agent). |

---

## 4. Engenharia de Qualidade e Auditoria Automatizada

| Ferramenta | Comando no Projeto | Escopo de Validação | Limitações Conhecidas |
|---|---|---|---|
| **Playwright CLI** | `npm run test:e2e` / `npm run test:e2e:ui` | Navegação real em Google Chrome headless nos viewports **1440px, 768px, 375px e 320px**; testa menu mobile, Hero, CTAs, FAQ, links, ausência de overflow horizontal, erros de console e validação local de formulários. | Preferência técnica pelo **Playwright CLI** em vez do Playwright MCP para economizar janela de contexto dos agentes. Nunca submeter formulários reais em produção. |
| **axe-core** | `npm run audit:accessibility` | Auditoria automatizada WCAG 2.2 AA integrada ao Playwright (`@axe-core/playwright`), classificando achados em `critical`, `serious`, `moderate` e `minor`. | Detecta ~57% dos critérios WCAG automáticos (contraste, labels, ARIA, headings). Deve ser complementada por revisão manual de teclado, ordem de foco, zoom 200% e leitor de tela. |
| **Lighthouse CI** | `npm run audit:lighthouse` | Auditoria automatizada (`lighthouserc.json`) das categorias **Performance, Accessibility, Best Practices e SEO**, salvando relatórios em `.lighthouseci/`. | Resultados variam conforme CPU/rede local, extensões e recursos externos. Analisar os diagnósticos concretos (LCP, CLS, TBT, contraste, meta tags) e não apenas o score geral. |

---

## 5. Tecnologias de Animação — Disponibilidade Seletiva

Nenhuma biblioteca de animação é instalada por padrão no `package.json` do boilerplate. O `frontend-specialist` (em alinhamento com o `design-specialist`) deve selecionar **no máximo a ferramenta necessária** para o escopo aprovado do cliente:

| Tecnologia | Documentação Oficial | Quando Utilizar | Quando Evitar | Instalação Seletiva (Somente no Projeto do Cliente) |
|---|---|---|---|---|
| **CSS Nativo (`transform` / `opacity`)** | MDN / `src/styles/globals.css` | **Padrão do boilerplate.** Hover states, foco, transições simples de entrada e microinterações leves. | Sequências complexas sincronizadas com scroll ou máquinas de estado vetoriais. | Já incluso (zero JS adicional). |
| **GSAP + ScrollTrigger** | [gsap.com/docs/v3/Plugins/ScrollTrigger](https://gsap.com/docs/v3/Plugins/ScrollTrigger/) | Timelines complexas, animações dirigidas por scroll (scroll-driven), pinning, parallax controlado e narrativas visuais em landing pages de alto impacto. | Microinterações simples de botões/modais ou sites institucionais onde CSS resolve. | `npm i gsap` |
| **Motion (Framer Motion)** | [motion.dev](https://motion.dev/) | Transições declarativas entre componentes React, animações de layout (`layoutId`), presença (`AnimatePresence`) e gestos interativos em Client Components isolados. | Páginas 100% estáticas sem estado React ou combinação redundante com GSAP no mesmo componente. | `npm i motion` |
| **Rive** | [rive.app](https://rive.app/) | Ilustrações vetoriais interativas, ícones animados com máquinas de estado (state machines) que reagem a cursor/clique/input com alto desempenho em Canvas/WebGL. | Substituir layout HTML/CSS ou textos indexáveis por SEO. | `npm i @rive-app/react-canvas` |

### Regras Obrigatórias para Qualquer Tecnologia de Animação
1. **Proibição de redundância:** Não instalar GSAP + Motion + Rive simultaneamente sem justificativa arquitetural documentada.
2. **Acessibilidade (`prefers-reduced-motion`):** Toda animação em JS ou CSS deve respeitar `window.matchMedia('(prefers-reduced-motion: reduce)')` (ex.: `gsap.matchMedia()`, `useReducedMotion()` no Motion).
3. **Resiliência de Conteúdo e SEO:** O conteúdo textual e os CTAs devem permanecer visíveis, legíveis e indexáveis mesmo se o JavaScript falhar ou antes da hidratação (evitar `opacity: 0` permanente no SSR/Static Export).
4. **Orçamento de Performance:** Isolar animações em Client Components folhas (`"use client"`), usar carregamento preguiçoso (`next/dynamic` ou IntersectionObserver) para ativos pesados (como arquivos `.riv`) e validar que o CLS permanece `0`.
