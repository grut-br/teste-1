# LANDING PAGE A3 EVALUATION — VERDANTIA Engenharia Térmica (Piloto)

Avaliação técnica e qualitativa real sobre as capturas e medições geradas por Playwright CLI (`1.65.0`) + `@axe-core/playwright` (`4.14.0`) em [`.ai-workspace/validation/landing-page-a3-pilot/`](../../../.ai-workspace/validation/landing-page-a3-pilot).

> **Critério de avaliação:** conforme Fase 7 de `.agents/workflows/new-landing-page.md`, não foi inventada nota numérica substitutiva; a aprovação apoia-se em inspeção visual direta das capturas PNG nas 5 resoluções e nos registros reais dos testes.

---

## 1. Resumo Comparativo: Passagem 1 vs Passagem 2

| Indicador | Passagem 1 (`evidences/pass-1/`) | Passagem 2 (`evidences/pass-2/`) |
|---|---|---|
| **Execução no Sandbox** | Bloqueada (`net::ERR_NETWORK_ACCESS_DENIED at http://127.0.0.1:61967/`) | N/A (executada diretamente fora do sandbox após evidência da Passagem 1) |
| **Overflow Horizontal (`320`–`1440px`)** | `0px` em todos os 5 viewports | `0px` em todos os 5 viewports |
| **CTA Principal Visível na Dobra** | `true` em `390/768/1024/1440px`; **`false` em `320x640`** (`h1Top: 270px`) | **`true` em todos os 5 viewports** (incl. `320x640`, `h1Top: 208px`) |
| **Violações `axe-core` (WCAG 2.2 AA)** | **1 violação `serious` (`color-contrast`)** em `1440px` e `390px` | **`0` violações** em `1440px` e `390px` |
| **Erros de Console / Página** | **1 erro 404** (`/favicon.ico` ausente) | **`0` erros** de console, página ou rede |
| **Diagrama SVG (`thermal-diagram.svg`)** | Texto das Zonas B e C encostando/cortando na borda direita | Margem interna ampla; texto legível sem cortes |
| **Interações (`Menu mobile`, `Esc`, Form)** | 4/4 aprovadas | 4/4 aprovadas |

---

## 2. Resultados por Viewport — Passagem 2 (Evidência Final)

Fonte: [`evidences/pass-2/inspection-report.json`](../../../.ai-workspace/validation/landing-page-a3-pilot/evidences/pass-2/inspection-report.json)

| Viewport | `scrollWidth` / `innerWidth` | Overflow | `h1FontSize` | CTA na Dobra | Diagrama Carregado | Captura Inspecionada |
|---|---|---|---|---|---|---|
| `320 × 640` | `320 / 320` | `0px` | `28px` | **Sim (`true`)** | Sim | [`viewport-320.png`](../../../.ai-workspace/validation/landing-page-a3-pilot/evidences/pass-2/viewport-320.png) |
| `390 × 844` | `390 / 390` | `0px` | `28px` | **Sim (`true`)** | Sim | [`viewport-390.png`](../../../.ai-workspace/validation/landing-page-a3-pilot/evidences/pass-2/viewport-390.png) / [`fullpage-390.png`](../../../.ai-workspace/validation/landing-page-a3-pilot/evidences/pass-2/fullpage-390.png) |
| `768 × 1024` | `768 / 768` | `0px` | `32px` | **Sim (`true`)** | Sim | [`viewport-768.png`](../../../.ai-workspace/validation/landing-page-a3-pilot/evidences/pass-2/viewport-768.png) |
| `1024 × 768` | `1024 / 1024` | `0px` | `41.984px` | **Sim (`true`)** | Sim | [`viewport-1024.png`](../../../.ai-workspace/validation/landing-page-a3-pilot/evidences/pass-2/viewport-1024.png) |
| `1440 × 900` | `1440 / 1440` | `0px` | `53.6px` | **Sim (`true`)** | Sim | [`viewport-1440.png`](../../../.ai-workspace/validation/landing-page-a3-pilot/evidences/pass-2/viewport-1440.png) *(+ [`fullpage-1440.png`](../../../.ai-workspace/validation/landing-page-a3-pilot/evidences/pass-1/fullpage-1440.png) da Passagem 1)* |

*(Observação sobre `fullpage-1440.png`: o script `inspect-pilot.mjs` também gravou [`evidences/pass-2/fullpage-1440.png`](../../../.ai-workspace/validation/landing-page-a3-pilot/evidences/pass-2/fullpage-1440.png) na Passagem 2; as 6 capturas abertas e verificadas diretamente na Passagem 2 foram `viewport-1440`, `viewport-1024`, `viewport-768`, `viewport-390`, `viewport-320` e `fullpage-390`).*

---

## 3. Avaliação Qualitativa nos 10 Atributos da Fase 6

1. **Qualidade e foco da primeira dobra (Hero + CTA visível):** **Aprovado.** Na Passagem 2, tanto no desktop (`1440px`, `1024px`) quanto no tablet (`768px`) e mobile (`390px`, `320px`), `H1`, subtítulo e os dois CTAs aparecem legíveis na primeira dobra.
2. **Hierarquia tipográfica e legibilidade:** **Aprovado.** Escala progressiva nítida (`53.6px -> 42px -> 32px -> 28px`) combinada a sobretítulos monoespaçados e largura de leitura controlada (`<= 62ch`).
3. **Contraste real em todos os temas/superfícies:** **Aprovado após refinamento.** Na Passagem 1 havia 1 violação `serious` (`#1e6b5e` sobre `#122023` no selo do banner superior) e borda de contraste reduzido no `.eyebrow` sobre `#eae4d8`. Na Passagem 2, ambos foram corrigidos (`mono-tag--light` `#8cd4c5` e `--accent-copper-text` `#8c2e12`), zerando o `axe-core`.
4. **Ritmo vertical e respiro entre seções:** **Aprovado.** Alternância equilibrada entre respiro amplo no claro (`#F4F1EA`), lista horizontal numerada e bloco escuro (`#122023`).
5. **Composição e equilíbrio visual:** **Aprovado.** A Alternativa A (7/5 assimétrica) equilibra peso tipográfico à esquerda com o painel técnico escuro à direita no desktop e empilha naturalmente abaixo de `980px`.
6. **Variedade de layouts:** **Aprovado.** Nenhuma repetição mecânica de seções iguais: Hero 7/5 -> Lista editorial 01/02/03 -> Bento assimétrico com destaque escuro -> Faixa escura em 3 etapas -> Split + `<details>` -> Formulário split sobre `#EAE4D8`.
7. **Profundidade e separação de planos:** **Aprovado.** Uso contido de hairlines (`1px`), cards brancos limpos sobre mineral claro e blocos ardósia elevados para destaques e processo.
8. **Consistência de tokens, bordas, raios e alinhamentos:** **Aprovado.** Raios uniformes (`4px`/`8px`), bordas consistentes e margens corrigidas no `thermal-diagram.svg`. *Detalhe P2 menor observado na `viewport-1024.png`: na largura exata de `1024px`, os dois botões do Hero ficam empilhados em duas linhas na coluna esquerda em vez de lado a lado (não gera overflow nem prejudica toque).*
9. **Movimento e microinterações:** **Aprovado.** Transições sutis apenas em CSS (`transform`/`background-color`) respeitando `@media (prefers-reduced-motion: reduce)`, além de `<details>` nativo e menu mobile com fechamento por `Escape`.
10. **Responsividade e alvos de toque:** **Aprovado.** `0px` de overflow horizontal entre `320px` e `1440px`, botões com altura `>= 44px` (`51px` nos CTAs principais) e inputs com `min-height: 44px`.

---

## 4. Limitações de Auditoria Registradas com Transparência

- **Checklist Manual WCAG 2.2 AA:** o `axe-core` zerou (`0` violações), porém cobre apenas ~57% dos critérios automáticos; embora navegação por teclado (`Escape` no menu, `<details>` nativo e foco em erro do formulário) tenha sido testada via script, leitura completa com leitor de tela (NVDA/VoiceOver) e zoom manual a 200% permanecem fora da automação.
- **Lighthouse CI (`lhci`):** a CLI `0.16.0` foi verificada no pre-flight e está instalada globalmente, mas `lhci` não foi rodado nesta página isolada (a validação real de navegador cobriu Playwright 5 viewports + `@axe-core/playwright` + interações + console/rede).
