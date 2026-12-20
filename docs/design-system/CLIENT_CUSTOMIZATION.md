# Personalização para novos clientes

1. Leia o briefing e selecione uma direção visual justificada.
2. Copie/estenda a tipagem de `src/config/visual.ts` somente se necessário.
3. Defina `siteConfig.visualTheme` e os tokens semânticos do tema.
4. Mantenha conteúdo em `src/content/` e SEO fora da identidade visual.
5. Teste os componentes-base no laboratório de desenvolvimento.
6. Execute lint, typecheck, Static Export, Runtime, contraste, foco e reduced
   motion.
7. Remova ou mantenha o laboratório fora da publicação conforme a estratégia
   de produção; por padrão, a rota `/design-system` retorna 404 em produção.
