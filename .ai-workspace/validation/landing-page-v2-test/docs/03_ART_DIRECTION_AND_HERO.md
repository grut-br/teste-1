# Direção de Arte, Tokens e Exploração Estrutural — Recriação V2.2

## 1. Conceito Visual
Estética **editorial de palco de alta conversão ("Dark Stage & Signal Orange")**: fundo preto profundo com atmosfera cinematográfica de partículas/constelação e vinheta radial, acentos cirúrgicos em laranja elétrico (`#FF5500`) com glow moderado, tipografia condensada de impacto (`Anton`) combinada com corpo geométrico firme (`Montserrat`) e transições cinéticas (`marquees` cruzados, trilha vertical progressiva e comparativo `ANTES / HOJE`).

## 2. Tokens de Cor e Contraste WCAG AA

```css
:root {
  --bg: #0A0A0A;
  --surface-1: #0C0C0C;
  --surface-2: #121212;
  --surface-3: #161616;
  --surface-input: #0F0F10;
  --border-subtle: #262626;
  --border-card: #2F2F31;
  --accent: #FF5500;
  --accent-hover: #FF6A1A;
  --accent-soft: rgba(255, 85, 0, 0.14);
  --accent-glow: rgba(255, 85, 0, 0.32);
  --text-primary: #FFFFFF;      /* ~19.8:1 sobre #0A0A0A */
  --text-secondary: #C2C2C2;    /* ~10.9:1 sobre #0A0A0A */
  --text-muted: #9A9A9A;        /* ~6.9:1 sobre #0A0A0A (corrigido vs #666 da ref) */
  --text-on-accent: #0A0A0A;    /* ~6.3:1 sobre #FF5500 (AA garantido!) */
  --danger: #FF6B6B;            /* ~6.6:1 sobre #121212 */
  --danger-bg: rgba(255, 59, 59, 0.12);
  --success: #4ADE80;           /* ~10.8:1 sobre #121212 */
  --success-bg: rgba(74, 222, 128, 0.10);
}
```

## 3. Sistema Tipográfico
- **Display (`Anton`, 400, `uppercase`):**
  - `H1`: `clamp(2.35rem, 4.1vw, 3.65rem)`, `line-height: 1.03`, `letter-spacing: 0.01em`
  - `H2`: `clamp(2.1rem, 3.8vw, 3.5rem)`, `line-height: 1.04`, `letter-spacing: 0.01em`
  - Data destaque (`11 DE DEZEMBRO`): `clamp(2.4rem, 4vw, 3.7rem)`
- **Corpo e UI (`Montserrat`, 500–900):**
  - Corpo base: `1rem` (`16px`), `line-height: 1.6`, `--text-secondary`
  - `H3` das 4 etapas: `1.25rem` (`20px`), `800`
  - Labels de formulário: `0.75rem` (`12px`), `700`, `uppercase`, `letter-spacing: 0.06em`
  - Botões CTA: `0.9rem` (`14.4px`), `800`, `uppercase`, `letter-spacing: 0.04em`

## 4. Comparação Estrutural do Hero (Adaptação da Fase 3 do Workflow)
Como esta execução é uma **recriação fiel de referência**, em vez de inventar um Hero alternativo desconectado, comparamos 2 ajustes estruturais sobre a composição original:

| Critério | Opção A — Cópia Literal da Referência | Opção B — Fiel + Correções de Usabilidade (**Escolhida**) |
|---|---|---|
| Layout Desktop `1440px` | 2 colunas (copy+form esquerda, retrato palco direita) | Mesma proporção exata de 2 colunas com container `1200px` |
| Seletor DDI | Trunca em `"BR +55 · B"` | Largura adequada (`min-width: 112px`) exibindo `"BR +55"` limpo sem corte + seta SVG alinhada |
| Botão flutuante de áudio no mobile `390px` | Sobrepõe `"SEU PRIMEIRO NOME"` | Posicionado em `bottom: 84px; right: 14px` acima da barra sticky mobile (zero colisão com inputs ou labels) |
| Toast de notificação | Não dispensável, aparece sobre o topo do mobile | Compacto, dispensável via botão `×` (`Esc`/clique) e explicitamente marcado como ilustração da referência |
| Modo demonstrativo | Formulário envia para endpoint real | Banner discreto e claro `"Modo demonstrativo local — nenhum dado é enviado"` |

**Decisão:** Opção B — máxima fidelidade visual à referência (`#0A0A0A` + `#FF5500`, `Anton` + `Montserrat`, halo laranja, 2 colunas desktop) com eliminação dos defeitos de usabilidade/acessibilidade reais observados na referência.

## 5. Estratégia de Ativos Visuais Locais (`assets/img/`)
- `assets/img/hero-speaker.jpg` — retrato editorial gerado (Nano Banana integrado) de jovem palestrante em fundo `#0A0A0A` com iluminação de recorte laranja `#FF5500` segurando microfone (substituto visual compatível; não retrata pessoa real da referência).
- `assets/img/story-before.jpg` — cena editorial diurna de obra/construção civil para o painel `ANTES` com efeito sutil de scanlines (substituto ilustrativo compatível).
- `assets/img/story-after.jpg` — cena editorial noturna moderna à beira da piscina com iluminação urbana para o painel `HOJE` (substituto ilustrativo compatível).
- `assets/favicon.svg` — ícone vetorial minimalista `#0A0A0A` + `#FF5500` (previne 404 de `/favicon.ico`).
- **Carrossel de provas sociais:** 6 molduras verticais de smartphone (`248×470px`) construídas em HTML/CSS/SVG como **representação editorial demonstrativa da estrutura do carrossel da referência**, com aviso explícito de que prints pessoais originais não foram redistribuídos nem fabricados.
