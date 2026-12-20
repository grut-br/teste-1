# 03 — DIREÇÃO DE ARTE ("PRECISÃO TÉRMICA EDITORIAL")

**Etapa:** Fase 2 do workflow `.agents/workflows/new-landing-page.md` *(definida integralmente antes da implementação)*  
**Skills aplicadas:** `frontend-design`, `accessibility-ux`

---

## 1. Conceito Visual e Identidade

**Conceito:** **"Precisão Térmica Editorial"**  
Traduz confiabilidade de engenharia aplicada (inspeção instrumentada, controle térmico, conformidade documental) evitando o clichê visual de sites comuns de ar-condicionado ("azul piscina + floco de neve + cards genéricos"). A página deve parecer uma peça técnica de consultoria predial contemporânea: calma, precisa, legível e resoluta.

---

## 2. Paleta de Cores e Contraste WCAG 2.2 AA

| Token | Hex | Função | Contraste Verificado |
|---|---|---|---|
| `--surface-canvas` | `#F4F1EA` | Fundo principal mineral quente | Base clara neutra |
| `--surface-card` | `#FFFFFF` | Cartões técnicos, formulário e blocos elevados | Alto destaque sobre `--surface-canvas` |
| `--surface-ink` | `#122023` | Faixas de contraste (painel esquemático, processo, destaque modular, footer) | Base escura ardósia técnica |
| `--surface-ink-elevated` | `#1A2D31` | Sub-blocos sobre `--surface-ink` | Separação sutil de planos no escuro |
| `--text-primary` | `#122023` | Títulos e texto principal no claro | **> 14:1** sobre `#F4F1EA` e `#FFFFFF` (AAA) |
| `--text-muted` | `#4A585B` | Textos secundários e descrições no claro | **> 6.2:1** sobre `#F4F1EA` e `#FFFFFF` (AA/AAA) |
| `--text-on-ink` | `#F4F1EA` | Texto principal sobre `--surface-ink` | **> 14:1** sobre `#122023` |
| `--text-on-ink-muted` | `#B8C7C9` | Textos de apoio sobre `--surface-ink` | **> 8.5:1** sobre `#122023` |
| `--accent-copper` | `#A63D1E` | CTA principal e marcadores térmicos de alta prioridade | Texto branco `#FFFFFF` sobre `#A63D1E`: **~6.1:1** (passa WCAG AA para texto normal >= 4.5:1 e grande) |
| `--accent-copper-hover` | `#893116` | Hover do CTA principal | **> 7.5:1** com `#FFFFFF` |
| `--accent-teal` | `#1E6B5E` | Indicadores de equilíbrio operacional / conformidade | **~5.4:1** sobre `#FFFFFF` |
| `--border-hairline` | `#D7D1C5` | Linhas estruturais de 1px (estilo prancha técnica) | Discreto, preservando leitura |

---

## 3. Sistema Tipográfico

Para garantir **zero dependência de rede/CDN externa** e renderização determinística nos testes offline/sandbox (além de performance máxima em LP leve):
- **Display / Títulos (`--font-display`):** `"Aptos Display", "Segoe UI Variable Display", "Bahnschrift", "Inter", system-ui, -apple-system, sans-serif` — peso `700`/`600`, tracking `-0.025em`, `line-height: 1.08`.
- **Corpo (`--font-sans`):** `"Aptos", "Segoe UI Variable Text", "Segoe UI", system-ui, -apple-system, sans-serif` — tamanho base `1rem` (`16px`), `line-height: 1.6`, largura máxima de leitura `62ch`.
- **Rótulos Técnicos / Numeração (`--font-mono`):** `"Cascadia Mono", "Consolas", "SFMono-Regular", ui-monospace, monospace` — `0.78rem`, `letter-spacing: 0.06em`, `font-variant-numeric: tabular-nums`.

### Escala Fluida (`clamp()`)
- **H1 Hero:** `clamp(2rem, 4.2vw, 3.35rem)` (`32px` em `320px` até ~`53.6px` em `1440px`, evitando estouro horizontal em telas estreitas).
- **H2 Seções:** `clamp(1.65rem, 3vw, 2.35rem)`.
- **H3 Blocos:** `clamp(1.15rem, 1.5vw, 1.35rem)`.

---

## 4. Composição, Grid e Variedade Estrutural entre Seções

- **Container:** `max-width: 1200px`, padding lateral `clamp(1rem, 4vw, 2.5rem)`.
- **Variedade intencional (proibido empilhar seções iguais de 3 cards):**
  1. **Header:** barra única limpa com borda inferior `1px`, marca à esquerda, navegação central e CTA compacto à direita (colapsa em menu acessível abaixo de `860px`).
  2. **Hero (Assimétrico 7/5):** texto + dupla de CTAs à esquerda; painel técnico escuro (`#122023`) com diagrama vetorial `thermal-diagram.svg` e legendas operacionais à direita.
  3. **Desafios (Lista Editorial 2 Colunas):** título fixo/lateral à esquerda + 3 linhas horizontais numeradas (`01`..`03`) divididas por hairlines `1px`.
  4. **Soluções e Diferenciais (Bento Assimétrico 2+1+Destaque Escuro):** 3 frentes em grid estruturado + faixa horizontal escura contrastando a proposta modular sem fidelidade abusiva.
  5. **Processo (Faixa Escura Full-Width `#122023`):** fundo ardósia quebrando o ritmo claro, com 3 colunas conectadas por linha contínua de progressão técnica.
  6. **Objeções / FAQ (Layout Split):** introdução à esquerda + acordeão nativo acessível (`<details>/<summary>`) à direita.
  7. **Conversão / Diagnóstico (Bloco Elevado Branco sobre `#F4F1EA`):** resumo de expectativa à esquerda + formulário enxuto com rótulos explícitos à direita.

---

## 5. Linguagem Gráfica, Superfícies e Movimento

- **Ativos Visuais:** Diagrama vetorial SVG técnico autoral (`assets/thermal-diagram.svg`, peso mínimo, nítido em qualquer DPI) representando medição instrumentada em zonas térmicas (Chiller / VRF / Sala Crítica). Zero uso de Higgsfield (créditos preservados, sandbox restrito) e zero fotos falsas.
- **Superfícies, Bordas e Sombras:** raios contidos (`4px` em botões/inputs, `8px` em painéis principais), foco nítido em bordas de `1px` sólidas e sombras quase inexistentes (`0 12px 30px -18px rgba(18, 32, 35, 0.16)`) apenas em superfícies elevadas.
- **Movimento:** 100% CSS nativo (`transform` e `border-color`/`background-color` em `180ms ease`), **sem** `gsap`, `motion` ou `rive`, e respeitando integralmente `@media (prefers-reduced-motion: reduce)`.

---

## 6. Diretrizes de Responsividade (`320px` a `1440px`)

- **320px e 390px:** stack em 1 coluna, `overflow-wrap: break-word`, padding horizontal `16px`, botões e alvos de toque com altura mínima `44px`, menu mobile em drawer/painel abaixo do header sem causar overflow horizontal (`scrollWidth <= innerWidth`).
- **768px:** transição suave para layouts 2 colunas onde há espaço confortável (mantendo Hero legível sem esmagar o SVG).
- **1024px e 1440px:** composição editorial plena 7/5 no Hero, 2 colunas em Desafios/FAQ/Formulário e 3 colunas em Processo.
