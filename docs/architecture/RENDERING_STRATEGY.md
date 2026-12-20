# Estratégia de renderização

## Decisão

O projeto usa **App Router** com **React Server Components** como padrão.
Páginas e componentes permanecem no servidor sempre que não precisam de estado,
eventos do navegador, APIs Web ou efeitos client-side.

Um **Client Component** deve ser introduzido somente com a diretiva `"use
client"` e uma justificativa clara, por exemplo interação de menu, formulário
controlado ou animação dependente do navegador. O limite client deve ser o menor
possível.

## Perfis

- **Static Export:** `BUILD_PROFILE=static npm run build:static` gera HTML,
  CSS, JavaScript e assets em `out/`. O servidor não precisa executar Node.js.
- **Next.js Runtime:** `npm run build:runtime` gera o build de produção padrão;
  `npm run start` executa o servidor Next.js.

O script Node usado pelos builds evita sintaxe de variável de ambiente específica
de um sistema operacional.

## Regras de compatibilidade

- Rotas estáticas e conteúdo local são o caminho preferencial.
- Rotas dinâmicas no perfil estático precisam de geração prévia de todos os
  parâmetros.
- Imagens usam `unoptimized` no Static Export para não depender do otimizador
  de imagens do servidor.
- Fontes locais e metadados estáticos são recomendados.
- API Routes, Server Actions, Middleware dependente de execução e cookies de
  servidor não fazem parte do caminho estático.

## Limitações

Static Export não fornece servidor, ISR, requisições server-side em runtime ou
processamento de formulários. Para esses casos, usar serviço externo ou o
perfil Runtime, documentando a decisão por projeto.
