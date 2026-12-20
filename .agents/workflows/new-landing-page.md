# Workflow: new-landing-page

**Objetivo:** projetar, implementar, inspecionar visualmente e validar uma landing page orientada à conversão com rigor de direção de arte, de forma agnóstica (seja em projeto independente ou no WEB TEMPLATE).

**Skills (carregamento contextual sob demanda):**
- **Base metodológica:** `briefing-strategy`, `copywriting`, `frontend-design`, `design-refinement`, `seo-engineering`, `accessibility-ux`, `performance-engineering`, `quality-assurance`.
- **Condicionais:**
  - `frontend-implementation`: selecionar **somente conforme a stack e necessidade de implementação** (ex.: projetos React/Next.js ou WEB TEMPLATE). Landing pages em HTML/CSS/JS puro ou outras stacks implementam diretamente no padrão nativo do projeto sem carregar instruções específicas de Next.js.
  - `motion-design`: somente se movimento além de CSS nativo for compatível com as restrições e justificado.
  - `21st-ui-explore` / `21st-ui-build` / `21st-ui-review`: metodologia ou CLI/MCP somente quando autenticado em pre-flight.
  - `higgsfield-generate`: somente quando disponível e com autorização explícita de créditos.

**Referências:** `AI_CAPABILITY_REGISTRY.md`, `AI_RESOURCE_SELECTION_MATRIX.md` e `OPERATIONAL_ENVIRONMENT_GUIDE.md`.  
**Coordenação entre papéis:** os 5 papéis canônicos (`manager`, `design-specialist`, `frontend-specialist`, `seo-specialist`, `qa-specialist`) definem responsabilidades claras por fase, sem obrigar a criação de subagentes separados quando o agente coordenador puder executar adequadamente.

---

## Fluxo Obrigatório em 7 Fases

### Fase 1 — Briefing, Contexto e Pesquisa Visual (`manager` + `design-specialist`)
- **Detectar o contexto antes de tudo:** verificar diretório, stack, hospedagem e scripts existentes no projeto sem pressupor Next.js, `src/`, `package.json` ou WEB TEMPLATE (ler `PROJECT_STATUS.md` somente se for o WEB TEMPLATE).
- Analisar o briefing comercial (`briefing-strategy` + `copywriting`) para registrar fatos, objeções, CTAs e lacunas sem inventar provas sociais, métricas ou certificações.
- Quando pertinente, pesquisar referências visuais (`design-specialist`), identificando hierarquia, primeira dobra, ritmo e contraste — separando **inspiração estrutural** de **cópia** (sem buscas artificiais).

### Fase 2 — Direção de Arte (`design-specialist`)
Definir por escrito antes de qualquer código:
1. **Conceito visual** e **identidade da marca** (evitando estética genérica de template/AI).
2. **Paleta de cores** (superfícies, texto, acento e validação de contraste WCAG AA).
3. **Sistema tipográfico** (escala, contraste entre display/títulos/corpo, ritmo de leitura).
4. **Grid e ritmo de seções** (densidade, respiro, assimetrias intencionais).
5. **Linguagem gráfica e tratamento de imagens** (proporções, enquadramento, assets reais, SVG técnico ou mídia gerada sob autorização).
6. **Elementos distintivos** e **linguagem de movimento** (CSS nativo por padrão; libs de animação apenas se compatíveis e necessárias).

### Fase 3 — Exploração Visual do Hero (`design-specialist`)
- Criar e comparar **2 a 3 alternativas estruturais distintas para a Hero** antes da implementação completa (variando hierarquia, disposição de CTA e mídia — variação apenas de cor não conta).
- Planejar variedade estrutural entre as seções seguintes para **evitar repetição automática de grids idênticos de cards**.
- **Pre-flight de exploração:** usar `21st` CLI/MCP somente se autenticado; se indisponível (`401`/desconectado), executar exploração estrutural local com `frontend-design` + `design-refinement` e registrar o fallback.
- Selecionar a alternativa vencedora e justificar a decisão pelos critérios de clareza, hierarquia, diferenciação, conversão, adequação ao público e viabilidade responsiva.

### Fase 4 — Seleção do Arsenal (`Resource Selection Plan` — `manager`)
- Consultar `AI_CAPABILITY_REGISTRY.md` e `AI_RESOURCE_SELECTION_MATRIX.md` (*Landing Page Premium* ou *Landing Page Leve (Static / PHP)*), orientando a seleção pelas **capacidades reais** e pela stack detectada na Fase 1.
- Preencher o **`Resource Selection Plan`** classificando cada recurso em *Essencial*, *Recomendado*, *Opcional*, *Desnecessário* ou *Indisponível (+ Fallback)*.
- Detectar quais ferramentas e scripts de build, testes, acessibilidade, SEO e performance estão realmente disponíveis no projeto ou ambiente antes de incluí-los no plano.
- Para geração de mídia via `higgsfield`, respeitar restrições de sandbox e solicitar **autorização explícita de créditos** antes de acionar.

### Fase 5 — Implementação (`frontend-specialist` + `seo-specialist`)
- Aplicar rigorosamente a stack identificada sem impor boilerplate ou arquitetura alheia:
  - **Se WEB TEMPLATE:** usar `src/styles/globals.css`, `src/config/*`, `src/content/*`, Server Components por padrão, `Static Export` (`npm run build:static`) e governança de analytics.
  - **Se projeto independente:** seguir a arquitetura definida via `init-project.md` (seja HTML/CSS/JS nativo, React, Next.js próprio, Astro, etc.) sem acoplar a caminhos ou scripts exclusivos do WEB TEMPLATE.
- Consultar `context7` MCP (identificador canônico) apenas quando houver dúvida real de API/versão.
- Implementar SEO técnico/semântico (`seo-engineering`) e performance (`performance-engineering`) coerentes com o modelo de entrega (estático, SSR ou SSG), garantindo `prefers-reduced-motion`, semântica HTML, metadata/JSON-LD fiéis aos fatos e CSP compatível.

### Fase 6 — Inspeção Visual Real (`qa-specialist` + `design-specialist`)
Executar o build ou servidor local apropriado à stack (seguindo protocolo de loopback do Registry se houver sandbox) e capturar telas com Playwright nos viewports **`320px`, `390px`, `768px`, `1024px` e `1440px`** avaliando os 10 atributos obrigatórios:
1. Qualidade e foco da primeira dobra (Hero + CTA visível).
2. Hierarquia tipográfica e legibilidade.
3. Contraste real em todos os temas/superfícies (incluindo botões-link e estados).
4. Ritmo vertical e respiro entre seções.
5. Composição e equilíbrio visual.
6. Variedade de layouts (sem sequência monótona de cards genéricos).
7. Profundidade e separação de planos.
8. Consistência de tokens, bordas, raios e alinhamentos.
9. Movimento e microinterações (fluidos e respeitando `prefers-reduced-motion`).
10. Responsividade sem overflow horizontal (`320px` a `1440px`) e alvos de toque adequados.

#### Inspeção Condicional de Ativos Gráficos (SVGs, Diagramas e Imagens)
Quando a landing page utilizar **SVGs autorais, diagramas, ilustrações vetoriais, imagens responsivas ou elementos gráficos customizados** (sem tornar o uso de SVG obrigatório), inspecione visualmente nas capturas reais:
- Texto cortado, truncado ou colidindo com bordas/linhas internas;
- Elementos posicionados fora do `viewBox` ou recortados;
- Margens internas insuficientes dentro de caixas ou painéis gráficos;
- Problemas de escala entre `320px` e `1440px`;
- Legibilidade de rótulos e legendas em resoluções menores;
- Proporção e enquadramento adequados *(overflow HTML e `axe-core` não detectam esses defeitos visuais dentro de SVGs)*.

### Fase 7 — Refinamento Qualitativo e Critério de Qualidade (`frontend-specialist` + `qa-specialist` + `design-specialist` + `manager`)
- Corrigir todos os defeitos visuais P0/P1 e achados de direção de arte identificados na Fase 6 antes de considerar concluído.
- Detectar e executar apenas as validações reais compatíveis e disponíveis no projeto/ambiente (build se aplicável, lint/typecheck se existirem, Playwright responsivo, `axe-core` WCAG 2.2 AA + revisão manual, e auditoria de SEO/performance como Lighthouse CI quando disponível). Nunca exigir `npm run validate:*` fora do WEB TEMPLATE.
- **Critério de Qualidade Visual (obrigatório):** uma landing page **não** é aprovada apenas porque compila, passa em checks estáticos, tem animações ou zera o `axe-core`. A aprovação exige julgamento qualitativo explícito da direção de arte alinhado ao briefing e capturas inspecionadas — **proibido** inventar nota numérica substitutiva.
- Registrar o `Resource Usage Log` ao final (distinguindo bloqueios ambientais de aprovações reais).
