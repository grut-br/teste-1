---
name: Accessibility & UX
description: Avalia semântica, teclado, foco, contraste, formulários, experiência mobile e auditoria axe-core
---

## Núcleo Agnóstico

Adote **WCAG 2.2 AA** como padrão de acessibilidade e usabilidade para qualquer interface web.

- Verifique estrutura de headings (`h1`–`h6` sem saltos arbitrários), landmarks semânticos (`header`, `nav`, `main`, `footer`), visibilidade e ordem lógica de foco, navegação completa por teclado e nomes acessíveis claros.
- Valide contraste de texto e elementos interativos, área mínima de toque (hit targets), suporte a zoom de até 200%, respeito a `prefers-reduced-motion`, mensagens de erro associadas a campos em formulários e clareza em estados vazios e de carregamento.
- Prefira HTML nativo semântico antes de atributos ARIA; utilize `aria-*` apenas quando o elemento nativo não expressar o estado ou papel necessário.
- Ao executar auditorias automatizadas (ex.: `axe-core`), diferencie achados por severidade (`critical`, `serious`, `moderate`, `minor`), nunca ignorando violações sem justificativa registrada, e produza evidências por página/tela.
- **Regra obrigatória:** nunca afirme conformidade WCAG 2.2 AA completa apenas com ferramentas automáticas; complemente sempre com revisão manual de navegação por teclado, visibilidade de foco, leitura de tela e zoom de 200%.

## Adaptações WEB TEMPLATE

- Exclusivamente quando estiver operando dentro do repositório **WEB TEMPLATE**, execute os validadores específicos do boilerplate:
  - `npm run validate:accessibility` (contratos estruturais do template)
  - `npm run audit:accessibility` (`Playwright + @axe-core/playwright` sobre a configuração local).

## Projetos Independentes

- Em projetos independentes (SaaS, ERPs, apps React/Next/Vite ou HTML próprio), **não presuma** que `npm run validate:accessibility` ou `npm run audit:accessibility` existam.
- Inspecione o `package.json` do projeto-alvo para localizar sua suíte nativa (ex.: testes `@axe-core/playwright`, Vitest/Testing Library com `vitest-axe` ou scripts E2E próprios); quando não houver automação configurada e o projeto possuir UI, execute verificações diretas via Playwright CLI (conforme pre-flight e regras de loopback do `AI_CAPABILITY_REGISTRY.md`) combinadas à revisão manual obrigatória.
