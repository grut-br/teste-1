---
name: Frontend Implementation
description: Implementa interfaces, páginas e componentes responsivos e publicáveis conforme a stack do projeto
---

## Núcleo Agnóstico

Implemente interfaces responsivas, semânticas e sustentáveis respeitando a arquitetura detectada no projeto — **sem pressupor Next.js, React, estrutura `src/` ou `package.json` como padrão universal**.

- **Separação de responsabilidades:** mantenha conteúdo, configuração, estado e apresentação organizados de forma clara conforme as convenções do projeto-alvo.
- **Semântica, acessibilidade e economia de bundle:** priorize HTML semântico, preserve navegação por teclado e contraste, evite JavaScript e dependências externas desnecessárias e não adicione backend quando não houver necessidade comprovada.
- **Conversão e privacidade:** para fluxos de conversão, prefira links ou formulários semânticos, mantenha dados pessoais (PII) fora de analytics e deixe explícito ao usuário quando uma ação apenas abre destino externo.
- **Integração de ferramentas (condicionada a `AI_CAPABILITY_REGISTRY.md` e `AI_RESOURCE_SELECTION_MATRIX.md`):**
  - **`Context7` MCP:** após confirmar disponibilidade em pre-flight, consulte documentação oficial na versão real detectada no projeto antes de usar APIs sujeitas a mudança entre versões.
  - **`21st.dev` (MCP/CLI e skills `21st-*`):** consulte apenas após confirmar autenticação no pre-flight e definir a direção visual; caso indisponível (`401`/desconectado), componha localmente sobre os tokens do projeto sem dependências extras.
  - **Animações seletivas:** use CSS nativo (`transform`/`opacity`) por padrão; só inclua bibliotecas como `gsap`, `motion` ou `rive` se permitidas pelas restrições da matriz (nunca em landing pages leves/estáticas restritas).
  - **Navegação de código:** utilize `Select-String` (prioritário no Windows PowerShell), `rg` (somente se disponível no PATH), `read_file` e verificação nativa de tipos/lint do projeto. **Nunca recomende ou tente acionar `Serena MCP` enquanto permanecer desabilitada no Registry.**
- **Validação:** inspecione o projeto para detectar e executar apenas os comandos de build, lint, typecheck e testes que realmente existam nele.

## Adaptações WEB TEMPLATE

Exclusivamente quando o projeto for o **WEB TEMPLATE** (ou quando suas estruturas tiverem sido explicitamente detectadas e forem pertinentes):

- Siga a arquitetura W1 e o perfil de publicação (`Static Export` ou `Runtime`).
- Utilize Server Components por padrão e justifique cada `"use client"`.
- Separe conteúdo em `src/content/`, configurações em `src/config/` e adapte tokens a partir de `src/styles/globals.css` e `src/config/visual.ts`.
- Execute os comandos do boilerplate aplicáveis à tarefa (`npm run lint`, `npm run typecheck`, `npm run build:static` / `npm run build:runtime` e `npm run test:e2e`).

## Projetos Independentes

- Em projetos independentes ou preexistentes, detecte primeiro a stack real (**Next.js**, **React/Vite**, **Astro**, **Vue/Svelte**, **HTML/CSS/JS puro**, **SSR** ou **SSG**), os diretórios existentes e eventuais scripts no projeto.
- **Não** imponha Next.js/React nem HTML/CSS/JS como stack obrigatória, e **não** trate a ausência de `src/`, `package.json` ou scripts do WEB TEMPLATE como erro.
- Em landing pages ou sites em HTML/CSS/JS nativo, implemente diretamente com HTML5 semântico, CSS modular e JS vanilla mínimo sem carregar convenções de Next.js/Server Components.
- Em projetos React/Next/SSR/SSG próprios, respeite suas rotas, design tokens e suíte nativa de build e testes (`vite build`, `next build`, Playwright, etc.).
