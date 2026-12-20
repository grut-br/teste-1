# API e composição

As props são contratos simples em `src/types/sections.ts`. Exemplo:

```tsx
<FeatureGrid
  title="Serviços principais"
  variant="editorial"
  items={[
    { title: "Consultoria", description: "Descrição aprovada pelo cliente." },
  ]}
/>
```

`Hero` recebe `actions`, `media` e `complement` como slots. `GallerySection`
aceita imagem opcional; sem imagem, usa placeholder explicitamente demonstrativo.
`FAQSection` usa `<details>` nativo e não precisa de Client Component.

`Header` é Client Component exclusivamente porque controla o menu mobile;
Footer, Breadcrumb e todas as seções permanecem Server Components.
