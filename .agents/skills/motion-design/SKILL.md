---
name: Motion Design
description: Planeja microinterações e animações úteis, acessíveis e eficientes (CSS, GSAP, Motion, Rive)
---

## Núcleo Agnóstico

Só adicione movimento quando esclarecer causa e efeito, orientar atenção ou trouxer valor funcional deliberado à experiência.

### Seleção de Tecnologia (Disponibilidade Seletiva)
1. **CSS Nativo (`transform` / `opacity`):** padrão preferencial para transições leves e estados de foco/hover, compatível com qualquer stack e hospedagem estática. Evite `transition: all`.
2. **GSAP + ScrollTrigger (`gsap`):** utilizar somente quando o escopo exigir timelines complexas, scroll-driven animations, pinning ou parallax controlado e não houver restrição de peso/hospedagem.
3. **Motion (`motion`):** utilizar para microinterações declarativas, presença (`AnimatePresence`) e transições de layout em aplicações React compatíveis.
4. **Rive (`@rive-app/react-canvas`):** utilizar apenas para ilustrações vetoriais interativas com máquina de estados.

### Regras Obrigatórias
- Consulte `AI_CAPABILITY_REGISTRY.md` e `AI_RESOURCE_SELECTION_MATRIX.md` antes de selecionar bibliotecas externas (ex.: LPs leves/estáticas proíbem `gsap`, `motion` e `rive`).
- Não instale múltiplas bibliotecas para resolver o mesmo problema sem justificativa.
- Consulte documentação atualizada via **`Context7` MCP** (`context7`, após pre-flight) antes de usar APIs específicas de GSAP, Motion ou Rive.
- Respeite obrigatoriamente `prefers-reduced-motion`, evite deslocamento de layout (`CLS`) e garanta que todo conteúdo essencial permaneça visível e funcional sem animação.

## Adaptações WEB TEMPLATE

Exclusivamente quando o projeto for o **WEB TEMPLATE**:
- Mantenha CSS nativo como padrão sem adicionar pacotes ao `package.json` neutro do boilerplate, salvo aprovação explícita no projeto derivado e registro no `Resource Selection Plan`.

## Projetos Independentes

- Em projetos independentes (React, Next.js, Vue, Astro, HTML/CSS/JS puro), verifique primeiro as restrições de orçamento de JavaScript e hospedagem antes de instalar qualquer biblioteca de animação; marque pacotes não instalados como *"A instalar no projeto alvo após aprovação"*.
