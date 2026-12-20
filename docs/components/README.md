# Biblioteca de componentes e seções

## Arquitetura

- `src/components/ui/`: primitivos da W3.
- `src/components/layout/`: Header, Footer e Breadcrumb.
- `src/components/sections/`: estruturas comerciais e institucionais.
- `src/types/sections.ts`: contratos de dados desacoplados.

As seções consomem tokens da W3 e recebem conteúdo por props. O showcase em
`/components` é apenas desenvolvimento: produção retorna 404.

## Matriz inicial

| Componente | Finalidade | Categoria | Variantes | Server | Prioridade |
|---|---|---|---|---|---|
| Header | Marca, navegação e CTA | Navegação | split, center; menu mobile | Client, apenas por menu | Alta |
| Footer | Navegação secundária, contato e legal | Navegação | grupos variáveis | Server | Alta |
| Breadcrumb | Contexto de página | Navegação | quantidade variável | Server | Média |
| Hero | Abertura e proposta de valor | Conversão | centered, split, editorial, graphic | Server | Alta |
| AboutSection | Contexto, história e fatos | Institucional | split, editorial | Server | Alta |
| FeatureGrid | Serviços, produtos e benefícios | Conteúdo | cards, list, editorial | Server | Alta |
| ProcessSteps | Como funciona e etapas | Explicativa | composição linear | Server | Alta |
| StatsSection | Números autorizados | Confiança | grid responsivo | Server | Média |
| TestimonialGrid | Depoimentos aprovados | Confiança | grid variável | Server | Média |
| FAQSection | Perguntas frequentes | Explicativa | details nativo | Server | Alta |
| GallerySection | Portfólio e mídia | Visual | grid, feature | Server | Média |
| CTASection | Próxima ação | Conversão | accent, quiet | Server | Alta |

## Regras

Reutilize uma seção quando finalidade, hierarquia e interação forem as mesmas.
Crie componente novo quando o contrato ou objetivo mudarem. Não coloque copy de
cliente, integração de WhatsApp, formulário ou dados inventados dentro da seção.
