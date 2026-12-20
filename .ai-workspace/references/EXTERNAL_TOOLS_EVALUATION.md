# Avaliação de ferramentas externas — W2 (Registro Histórico)

> **Aviso Operacional (Sprint A4):** Este documento registra a avaliação histórica de W2 (2026-11-10). Para disponibilidade real atual (ex.: `21st` `401`, `Serena` desabilitada no Windows WDAC, `Higgsfield` bloqueada no sandbox, 5 viewports `320`/`390`/`768`/`1024`/`1440px` e protocolo `EACCES 127.0.0.1`), consulte sempre [`AI_CAPABILITY_REGISTRY.md`](../../AI_CAPABILITY_REGISTRY.md) e [`OPERATIONAL_ENVIRONMENT_GUIDE.md`](../../OPERATIONAL_ENVIRONMENT_GUIDE.md).

As páginas oficiais e repositórios foram consultados em 2026-11-10. Nenhuma
ferramenta foi instalada ou copiada integralmente.

| Ferramenta | Licença / sinais | Decisão | Motivo |
|---|---|---|---|
| [Taste Skill](https://github.com/Leonxlnx/taste-skill) | MIT; repositório ativo, browser checker e forte foco anti-template | ADAPTAR | Usar princípios de briefing, browser check e identidade; não importar imposição de layouts, fotos ou shaders. |
| [Hallmark](https://github.com/Nutlope/hallmark) | MIT; repositório ativo, temas e sloplint | REFERÊNCIA EXTERNA | Inspira auditoria e critérios anti-slop; temas e scripts não entram no núcleo. |
| [Anthropic Frontend Design](https://github.com/anthropics/skills/tree/main/skills/frontend-design) | Licença própria no diretório; skill oficial e orientação clara | ADAPTAR | Adotar processo de direção específica, plano/revisão e anti-default sem copiar o texto integral. |
| [Impeccable](https://github.com/pbakaus/impeccable) | Apache-2.0; detector e comandos de refinamento | REFERÊNCIA EXTERNA | Pode orientar refinamento futuro; instalação depende de avaliar engine, hooks e escopo. |
| [Emil Kowalski Skills](https://github.com/emilkowalski/skills) | MIT; skills de motion e performance | ADAPTAR | Adotar decisões de easing, duração, interruptibilidade e reduced motion na skill local. |
| [Vercel Web Interface Guidelines](https://vercel.com/design/guidelines) | Guia público, não dependência de runtime | ADOTAR COMO REFERÊNCIA | Fonte complementar para teclado, foco, mobile, semântica e performance; não é identidade visual obrigatória. |
| [21st.dev MCP & CLI](https://docs.21st.dev/mcp) | MCP oficial (`https://21st.dev/api/mcp`) + CLI `@21st-dev/cli` | INTEGRAR NO AMBIENTE (V2.2) | Descoberta, consulta e adaptação de componentes de UI e referências visuais pelo `frontend-specialist` e `design-specialist`, sem adicionar dependências ao `package.json` do projeto por padrão. |
| [Higgsfield MCP](https://higgsfield.ai/mcp) | MCP oficial (`https://mcp.higgsfield.ai/mcp`) via OAuth | INTEGRAR NO AMBIENTE (V2.2) | Geração e tratamento de imagens e vídeos pelo `design-specialist` (Visual / Creative Agent), exclusivamente mediante autorização explícita do usuário por consumir créditos da conta. |
| [Context7 MCP](https://github.com/upstash/context7) | MIT; MCP oficial (`https://mcp.context7.com/mcp`) | INTEGRAR NO AMBIENTE (V2.2) | Consulta sob demanda de documentação técnica atualizada por versão para Next.js, React, Tailwind, TypeScript, Playwright, GSAP, Motion e Rive. |
| [Serena MCP](https://github.com/oraios/serena) | MIT; MCP local (`uvx` / LSP) | INTEGRAR NO AMBIENTE (V2.2) | Busca semântica de símbolos, definições e referências em código existente sem leitura integral de arquivos. |
| [Repomix](https://github.com/yamadashy/repomix) | MIT; CLI (`repomix`) e MCP (`repomix --mcp`) | INTEGRAR NO AMBIENTE (V2.2) | Preparação de contexto seletivo sob demanda para auditorias amplas, com verificação Secretlint e exclusão de segredos (`repomix.config.json`). |
| [Playwright](https://playwright.dev/) | Apache-2.0; `@playwright/test` (`devDependencies`) | INTEGRAR EM QA (V2.2) | Testes funcionais e responsivos reais em navegador (1440px, 768px, 375px, 320px) via CLI para minimizar consumo de contexto dos agentes. |
| [axe-core](https://github.com/dequelabs/axe-core) | MPL-2.0; `@axe-core/playwright` (`devDependencies`) | INTEGRAR EM QA (V2.2) | Detecção automatizada de problemas WCAG 2.2 AA integrada ao Playwright, classificando severidades (`critical`, `serious`, `moderate`, `minor`). |
| [Lighthouse CI](https://github.com/GoogleChrome/lighthouse-ci) | Apache-2.0; `@lhci/cli` + `lighthouserc.json` | INTEGRAR EM QA (V2.2) | Auditoria automatizada de Performance, Accessibility, Best Practices e SEO com relatórios locais em `.lighthouseci/`. |
| [GSAP + ScrollTrigger](https://gsap.com/docs/v3/Plugins/ScrollTrigger/) | Licença padrão GSAP | DISPONIBILIDADE SELETIVA | Reservado para timelines complexas, scroll-driven animations e parallax quando o projeto do cliente exigir. Não instalado por padrão no boilerplate. |
| [Motion](https://motion.dev/) | MIT | DISPONIBILIDADE SELETIVA | Reservado para microinterações declarativas e transições de componentes React quando exigido pelo projeto. Não instalado por padrão no boilerplate. |
| [Rive](https://rive.app/) | MIT (runtimes) | DISPONIBILIDADE SELETIVA | Reservado para ilustrações vetoriais interativas com máquina de estados quando exigido pelo projeto. Não instalado por padrão no boilerplate. |

## Regras de integração

- A skill local é a fonte operacional; links externos são referências.
- Nenhuma ferramenta externa pode impor o mesmo estilo a todos os clientes.
- Licença, manutenção e compatibilidade devem ser reavaliadas antes de instalar.
- Sobreposições são resolvidas por domínio: Anthropic/Taste para direção,
  Emil para motion, Vercel/WCAG para qualidade, Impeccable/Hallmark para
  refinamento/auditoria, **21st.dev** para descoberta/adaptação de componentes de
  UI e **Higgsfield MCP** para geração/tratamento autorizado de mídia visual.
