# IMPLEMENTATION PLAN — Planejamento Arquitetural da Landing Page

**Data:** 2026-12-20  
**Escopo:** Fase 2 da `WEB BOILER — FULL VALIDATION SPRINT 01`  
**Base arquitetural:** Auditoria em [`BOILER_AUDIT.md`](./BOILER_AUDIT.md)

---

## 1. Classificação da Tarefa e Contexto

- **Classificação:** `COMPLEX TASK` (construção completa de landing page orientada à conversão dentro do consumidor **WEB TEMPLATE**).
- **Workflow aplicável:** [`.agents/workflows/new-landing-page.md`](../../.agents/workflows/new-landing-page.md) (7 fases), apoiado por `design-review`, `seo-audit`, `accessibility-audit` e `performance-audit`.
- **Contexto de execução:** Projeto consumidor **WEB TEMPLATE** (`src/app/`, `src/components/`, `src/config/`, `src/content/`, `src/features/`, `src/lib/`, `src/styles/`, `src/types/`).

### Skills Selecionadas (Sob Demanda)
- **Estratégia & Copy:** `briefing-strategy`, `copywriting`
- **Design & Experiência:** `frontend-design`, `design-refinement`, `motion-design`
- **Implementação & Engenharia:** `frontend-implementation`, `seo-engineering`, `accessibility-ux`, `performance-engineering`, `quality-assurance`

---

## 2. Resource Selection Plan (Pre-flight Real)

Baseado em [`AI_CAPABILITY_REGISTRY.md`](../../AI_CAPABILITY_REGISTRY.md):

| Recurso | Categoria | Classificação | Status / Pre-flight | Fallback |
|---|---|---|---|---|
| `read_file` / `write_file` / `edit_file` | Nativo | **Essencial** | Operacional | — |
| `Select-String` / PowerShell | Shell | **Essencial** | Operacional | — |
| `context7` | MCP | **Opcional** | Disponível (consultar só se houver dúvida de API Next.js 16) | `node_modules/next/dist/docs/` |
| `repomix` | MCP | **Desnecessário** | Não requerido (árvore pequena e já auditada) | `read_file` |
| `21st` CLI/MCP | MCP/CLI | **Indisponível** | Expirado (`HTTP 401`) | Composição local (`frontend-design` + `design-refinement`) |
| `higgsfield` CLI/MCP | MCP/CLI | **Indisponível** | MCP desconectado; CLI bloqueada no sandbox e consome créditos | Ativos autorais em SVG + CSS com identidade própria |
| `serena` | MCP | **Indisponível** | Desabilitado (`WDAC os error 4551`) | `Select-String` + `read_file` + `tsc --noEmit` |
| `Playwright CLI` (`@playwright/test`) | CLI/DevDep | **Essencial** | A validar após `npm ci` (pode exigir `BypassSandbox` para loopback `127.0.0.1`) | Inspeção manual |
| `axe-core` (`@axe-core/playwright`) | DevDep | **Essencial** | A validar após `npm ci` | Checklist WCAG manual |
| `Lighthouse CI` (`@lhci/cli`) | CLI | **Recomendado** | Disponível globalmente (a validar) | DevTools / métricas lab |
| `npm run validate:*` | Scripts Boiler | **Essencial** | Operacionais no WEB TEMPLATE | — |

---

## 3. Conceito, Identidade e Direção de Arte

### Identidade Original (Inspirada na Estrutura da Referência)
- **Marca fictícia/demonstrativa:** **ROTA ENCAIXE** (Aulão Estratégico — *Da ideia ao primeiro produto de entrada em 48 horas*).
- **Inspiração estrutural:** `https://fabricadelowticket.com/aulao/` — ritmo vertical de alta conversão, contraste forte sobre fundo escuro sofisticado, primeira dobra direta com headline de impacto + formulário imediato, faixa marquee em movimento, blocos de dor/problema, metodologia em etapas numeradas, bloco de especialista, provas sociais demonstrativas, FAQ, CTA final com formulário e rodapé completo.
- **Originalidade estrita:** zero cópia de imagens pessoais, nomes, depoimentos reais ou textos protegidos. Todas as provas sociais e métricas exibem identificação clara de conteúdo demonstrativo.

### Direção Visual e Tokens
- **Tema base do boiler:** `technology` (`data-theme="technology"` em `src/config/site.ts`), aproveitando diretamente os tokens semânticos existentes (`--color-background`, `--color-foreground`, `--color-surface`, `--color-surface-raised`, `--color-primary`, `--color-accent`, `--color-on-accent`, `--color-muted`, `--color-border`, `--color-focus-ring`).
- **Tipografia:** pilhas de sistema de alto contraste e zero latência (`--font-heading` e `--font-body`), garantindo LCP ultrarrápido e compatibilidade total com `Static Export` e CSP estrita (sem requisições externas a Google Fonts).
- **Contraste WCAG 2.2 AA:** todas as superfícies e CTAs usam pares com contraste ≥ 4.5:1 (texto normal) e ≥ 3:1 (texto grande/componentes).
- **Elementos distintivos e mídia:** composição gráfica editorial em SVG inline autoral e escalável (sem rostos reais, sem texto cortado, `viewBox` calibrado e inspecionado de `320px` a `1440px`), além de superfícies com camadas sutis de profundidade.
- **Movimento com propósito:**
  - Marquee horizontal contínuo em CSS puro (`@keyframes`), com pausa no hover/focus.
  - Entrada sutil de elementos e transições de foco/hover com `--ease-standard`.
  - Respeito integral a `@media (prefers-reduced-motion: reduce)` (pausa automática do marquee e transições instantâneas).

---

## 4. Arquitetura Modular na Estrutura Real do Boiler

Não criaremos pastas artificiais nem colocaremos tudo em um único arquivo. Cada artefato entra exatamente no lugar previsto pela arquitetura do **WEB TEMPLATE**:

```text
src/
├── app/
│   ├── layout.tsx                           # (Reutilizado) RootLayout com data-theme e JSON-LD global
│   ├── page.tsx                             # (Atualizado) Composição limpa da landing page + metadata SEO
│   ├── robots.ts                            # (Reutilizado) robots.txt estático
│   └── sitemap.ts                           # (Reutilizado) sitemap.xml estático
├── config/
│   ├── site.ts                              # (Atualizado) Marca ROTA ENCAIXE, visualTheme: "technology"
│   └── seo.ts                               # (Atualizado) Metadados e descrição reais da landing page
├── content/
│   ├── types.ts                             # (Preservado)
│   ├── site.ts                              # (Atualizado) Identidade local da marca
│   └── landing-page.ts                      # (Novo) Dados estruturados da landing page separados do JSX
├── types/
│   └── landing-page.ts                      # (Novo) Contratos TypeScript da landing page
├── lib/
│   └── conversion/
│       └── phone-mask.ts                    # (Novo) Utilitário puro de máscara BR de telefone (xx) xxxxx-xxxx
├── components/
│   ├── ui/                                  # (Reutilizado) Container, Stack, Heading, Text, Badge, Button, Surface, StyledLink
│   ├── layout/
│   │   ├── Header.tsx                       # (Reutilizado) Navegação mobile acessível
│   │   └── Footer.tsx                       # (Reutilizado) Rodapé completo estruturado
│   ├── sections/
│   │   ├── AnnouncementBar.tsx              # (Novo, Server) Barra superior informativa da transmissão
│   │   ├── LandingHero.tsx                  # (Novo, Server) Hero split com headline, ilustração SVG e formulário
│   │   ├── MarqueeBand.tsx                  # (Novo, Server) Faixa de movimento contínuo (CSS puro + reduced-motion)
│   │   ├── ProblemSection.tsx               # (Novo, Server) Identificação do problema em grid editorial assimétrico
│   │   ├── StepsSection.tsx                 # (Novo, Server) Metodologia em 4 etapas numeradas (reutiliza ProcessSteps/SectionFrame)
│   │   ├── SpecialistSection.tsx            # (Novo, Server) Apresentação do especialista (ilustração abstrata + credenciais demo)
│   │   ├── SocialProofSection.tsx           # (Novo, Server) Métricas demonstrativas + carrossel acessível
│   │   ├── FinalCtaSection.tsx              # (Novo, Server) CTA final com formulário e botão de modal informativo
│   │   └── FAQSection.tsx                   # (Reutilizado) Perguntas frequentes nativas (<details>/<summary>)
├── features/
│   └── landing/
│       ├── LeadCaptureForm.tsx              # (Novo, Client) Formulário demo com validação, máscara BR e estados (idle/loading/success/error)
│       ├── TestimonialCarousel.tsx          # (Novo, Client) Carrossel acessível com teclado, botões anterior/próximo e indicador de slide
│       └── AgendaModal.tsx                  # (Novo, Client) Modal acessível (dialog, Escape, foco, aria-modal) com cronograma do aulão
└── styles/
    ├── globals.css                          # (Preservado) Tokens, temas e contratos do boiler
    └── landing-page.css                     # (Novo) Estilos modulares escopados da landing page consumindo tokens semânticos
```

> **Decisão sobre CSS:** criar `src/styles/landing-page.css` importado em `src/app/page.tsx` evita inflar `src/styles/globals.css`, mantém o escopo isolado (a landing page pode ser removida sem comprometer o boiler) e consome exclusivamente os tokens semânticos do Design System.

> **Decisão sobre Server vs Client Components:**
> - **Server Components:** `AnnouncementBar`, `LandingHero`, `MarqueeBand`, `ProblemSection`, `StepsSection`, `SpecialistSection`, `SocialProofSection`, `FinalCtaSection`, `FAQSection`, `Footer`.
> - **Client Components (mínimos e isolados):** `Header` (existente), `LeadCaptureForm`, `TestimonialCarousel`, `AgendaModal`.

---

## 5. Estratégia de Interações e Funcionalidades

1. **Barra superior + Header acessível:** links internos suaves (`#problema`, `#etapas`, `#especialista`, `#depoimentos`, `#faq`, `#inscricao`) com menu mobile acessível.
2. **Formulário de inscrição demonstrativo (`LeadCaptureForm`):**
   - Campos: Nome completo, E-mail, WhatsApp (com máscara brasileira `(XX) XXXXX-XXXX` / `(XX) XXXX-XXXX`), Perfil/Momento (select) e consentimento LGPD.
   - Validação client-side reutilizando padrões de acessibilidade do boiler (`useId`, `aria-invalid`, `aria-describedby`, `role="alert"`).
   - Estados explícitos: `idle`, `loading` (transição breve simulada de 650ms), `success` (resumo da inscrição demonstrativa + opção de nova simulação) e `error`.
   - **Transparência total:** aviso explícito de que o formulário opera em **modo demonstrativo local** (sem backend e sem envio real de dados).
3. **Carrossel acessível (`TestimonialCarousel`):**
   - Controles Anterior / Próximo com `aria-label`.
   - Indicadores de página (`aria-current="true"`).
   - Suporte a navegação por teclado (`ArrowLeft` / `ArrowRight`).
   - Área `aria-live="polite"` para atualização anunciada de slide.
4. **Modal acessível (`AgendaModal`):**
   - Exibe o cronograma detalhado do aulão de 60 minutos.
   - Botão disparador com `aria-haspopup="dialog"`, fechamento via botão `×`, clique no backdrop e tecla `Escape`, com `role="dialog"`, `aria-modal="true"` e restauração de foco ao fechar.
5. **Marquee (`MarqueeBand`):**
   - Animação CSS pura infinita com conteúdo duplicado marcado como `aria-hidden="true"` para leitores de tela.
   - Pausa ao passar o mouse (`:hover`) e desativada sob `prefers-reduced-motion: reduce`.

---

## 6. Estratégia de SEO, Performance e Responsividade

- **SEO:** `createPageMetadata` em `src/app/page.tsx` com `title`, `description`, Open Graph, Twitter/X Card, `robots` e `canonical` (sem fabricar domínio se `siteConfig.url` estiver vazio). JSON-LD global (`Organization` + `WebSite`) + JSON-LD específico de `Event`/`FAQPage` se compatível sem dados inventados. Hierarquia estrita de headings (`h1` único no Hero, `h2` nas seções, `h3` nos itens).
- **Favicon:** não há `public/favicon.ico` no boiler (lacuna pré-existente). Vamos adicionar `src/app/icon.svg` (leve, vetorial, autoral) ou documentar caso afete `validate:static`.
- **Performance:** zero dependências externas adicionadas, zero fontes externas, zero imagens pesadas de rede, SVG inline otimizado, CSS modular leve e JavaScript mínimo (apenas 3 ilhas client novas além do `Header`).
- **Responsividade (6 viewports obrigatórios):** `320×640`, `375×812`, `390×844`, `768×1024`, `1024×768` e `1440×900`.

---

## 7. Riscos Técnicos e Mitigações

| Risco | Probabilidade | Mitigação |
|---|---|---|
| Overflow horizontal em `320px` (especialmente marquee, hero split ou modal) | Média | `overflow-x: clip` no container do marquee, `min-width: 0` em filhos de CSS Grid, testes reais em `320×640`. |
| Falha em `validate:design-system` / `validate:components` / `validate:security` | Baixa | Não alterar temas nem contratos das seções originais; não adicionar origens externas na CSP. |
| Bloqueio de loopback `127.0.0.1` no sandbox Windows durante Playwright/Lighthouse | Alta | Executar primeiro no sandbox; se `EACCES`, solicitar execução fora do sandbox para o servidor local e captura de evidências. |
| Contraste insuficiente no tema escuro (`technology`) | Baixa | Usar exclusivamente tokens contrastados (`--color-foreground`, `--color-muted`, `--color-accent`, `--color-on-accent`) e validar com `axe-core`. |
