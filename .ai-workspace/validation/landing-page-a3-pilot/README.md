# VERDANTIA Engenharia Térmica — Piloto Isolado Sprint A3

Landing page leve e independente construída para validação operacional ponta a ponta do comando `/new-landing-page`, sem acoplamento ao WEB TEMPLATE e sem dependências externas no projeto-alvo.

## Estrutura do Piloto

- `docs/01_BRIEFING_E_COPY.md` — briefing estruturado, lacunas comerciais pendentes e copy demonstrativa.
- `docs/02_PESQUISA_E_REFERENCIAS.md` — referências B2B de engenharia e diferenciação.
- `docs/03_DIRECAO_DE_ARTE.md` — conceito *Precisão Térmica Editorial*, paleta WCAG AA, tipografia e grid.
- `docs/04_ALTERNATIVAS_HERO.md` — comparação de 3 alternativas estruturais e justificativa da Alternativa A.
- `docs/05_RESOURCE_SELECTION_PLAN.md` — seleção contextual do arsenal (*Landing Page Leve/Static*).
- `index.html`, `styles.css`, `app.js`, `assets/thermal-diagram.svg` — landing page estática funcional.
- `scripts/inspect-pilot.mjs` — inspeção automatizada Playwright (`320`, `390`, `768`, `1024`, `1440px`) + `@axe-core/playwright`.
- `evidences/` — capturas PNG e relatórios JSON da Passagem 1 e Passagem 2.

## Como Executar a Inspeção Local

```bash
node .ai-workspace/validation/landing-page-a3-pilot/scripts/inspect-pilot.mjs pass-1
```

*(No ambiente Windows sandbox, se ocorrer bloqueio `EACCES 127.0.0.1`, executar com permissão fora do sandbox mantendo o mesmo comando).*
