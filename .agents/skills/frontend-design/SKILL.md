---
name: Frontend Design
description: Define direção artística, identidade visual, tipografia, composição e ativos visuais de um projeto
---

## Núcleo Agnóstico

Cada projeto deve ter identidade visual própria, independentemente de stack ou template. Analise público, contexto de produto, domínio e referências antes de escolher paleta, tipografia, grid, hierarquia visual e ativos de mídia.

- Nunca copie referências literalmente nem imponha uma estética genérica padrão.
- Defina sistema de cores, escala tipográfica, ritmo espacial, estados de interface (carregamento, vazio, erro, foco) e contraste mínimo compatível com WCAG 2.2 AA.
- Registre sempre as decisões visuais tomadas, o racional por trás da direção escolhida e as alternativas consideradas/descartadas.

## Adaptações WEB TEMPLATE

- Quando o projeto for explicitamente derivado do WEB TEMPLATE, respeite a arquitetura de tokens (`src/styles/globals.css`), temas e componentes base sem impor um estilo visual fixo do boilerplate aos projetos comerciais.
- Em landing pages no boilerplate, utilize o fluxo em 7 fases de `.agents/workflows/new-landing-page.md` (evitando acoplar projetos externos aos Starter Kits).

## Projetos Independentes e Ferramentas Externas

- Em projetos independentes (SaaS, dashboards, apps web ou sites externos), adapte a direção de arte à stack local do projeto-alvo (Next.js Runtime, React/Vite, HTML/CSS nativo ou design system próprio) sem presumir caminhos ou tokens do WEB TEMPLATE.
- **Uso condicionado ao `AI_CAPABILITY_REGISTRY.md` e Pre-flight:**
  - **`21st.dev` (`21st-ui-explore` / `21st` CLI/MCP):** só acionar ferramentas remotas após confirmar autenticação no pre-flight. Quando retornar `401` ou estiver desconectado, aplique exploração estrutural local (definindo 2–3 direções de layout e componentes com tokens próprios).
  - **`Higgsfield` (`design-specialist` como Visual / Creative Agent):** só propor ou acionar criação/tratamento de mídia personalizada após pre-flight válido (considerando bloqueios em sandbox e MCP desconectado) e **mediante autorização explícita do usuário** devido ao consumo de créditos; caso contrário, utilize ativos reais do cliente, SVG geométrico autoral ou gradientes/superfícies CSS.
