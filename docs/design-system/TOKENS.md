# Tokens

Os tokens têm três camadas:

1. **Primitivos:** valores crus de cor, tipo, espaço, raio, sombra, breakpoint,
   duração e easing em `src/styles/globals.css`.
2. **Semânticos:** finalidade consumida pelos componentes (`--color-primary`,
   `--color-surface`, `--color-focus-ring`, etc.).
3. **Componente:** contratos pequenos como `--component-radius` e estados do
   Button/Surface.

Componentes usam tokens semânticos, nunca a paleta primitiva. Uma identidade
altera semanticamente a aparência por `[data-theme]`, sem editar componentes.
