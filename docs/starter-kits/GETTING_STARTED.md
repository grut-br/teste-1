# Como iniciar um novo site

1. Receba o briefing e escolha o kit pela intenção, complexidade e ação
   comercial — não apenas pelo setor.
2. Copie ou use o repositório base; não copie componentes individualmente.
3. Selecione um item de `starterKitCatalog` como referência de composição.
4. Substitua conteúdo fictício em `src/content/` por conteúdo aprovado.
5. Configure identidade em `src/config/site.ts`/`src/config/visual.ts`.
6. Configure SEO em `src/config/seo.ts`, incluindo domínio real somente quando
   fornecido.
7. Configure telefone, mensagens e intents em `src/config/conversion.ts`.
8. Remova seções sem conteúdo real e adapte a navegação às páginas existentes.
9. Escolha Static Export por padrão; use Runtime apenas com necessidade real.
10. Execute todos os validadores, builds e auditorias antes da publicação.

Não foi criado CLI: o catálogo tipado e a composição compartilhada são menores,
mais transparentes e mais compatíveis com Windows/Static Export que um gerador
de arquivos adicional. Um script só deve ser reconsiderado quando houver
repetição comprovada de inicialização em múltiplos projetos.
