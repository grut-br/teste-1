---
name: Performance Engineering
description: Analisa carregamento, imagens, fontes, JavaScript, cache, Core Web Vitals e Lighthouse CI
---

## Núcleo Agnóstico

Avalie e otimize desempenho real de carregamento e interação com foco em dados concretos — **sem impor scripts de validação exclusivos de um boilerplate**.

- Identifique recursos críticos de renderização, peso e dimensões de imagens, carregamento de fontes, JavaScript efetivamente transferido por rota (separado do total de chunks compilados), política de cache, re-renderizações e Core Web Vitals (`LCP`, `CLS`, `INP` em campo / `TBT` em laboratório).
- Meça antes de otimizar, registre trade-offs e **não** instale bibliotecas (incluindo `gsap`, `motion` ou `rive`) quando HTML e CSS nativos resolverem a necessidade.
- **Análise além da pontuação geral:** nunca baseie uma auditoria apenas no score agregado; examine diagnósticos concretos (bloqueio de renderização, tamanho de ativos, `LCP`, `CLS`, `TBT`) e documente fatores ambientais (rede, cache, CPU, scripts externos e restrições de loopback no sandbox).
- Consulte `AI_CAPABILITY_REGISTRY.md` e `AI_RESOURCE_SELECTION_MATRIX.md` antes de acionar ferramentas externas.

## Adaptações WEB TEMPLATE

Exclusivamente quando o projeto for o **WEB TEMPLATE**:

- Execute `npm run validate:performance` (orçamento estrutural de Client Components e JS do boilerplate) e `npm run audit:lighthouse` (Lighthouse CI usando `lighthouserc.json`).

## Projetos Independentes

- Em projetos independentes (Next.js, React/Vite, Astro, HTML/CSS/JS estático, SSR ou SSG), **não exija** `npm run validate:performance` nem `lighthouserc.json` do WEB TEMPLATE.
- Detecte os comandos nativos disponíveis no projeto (ex.: output de `build`, análise de bundle ou scripts próprios) e combine com medição compatível com o ambiente (Lighthouse CI quando disponível e aplicável conforme protocolo de loopback em `OPERATIONAL_ENVIRONMENT_GUIDE.md`, ou DevTools/Network e medição de ativos transferidos em páginas estáticas leves).
