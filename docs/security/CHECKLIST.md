# Checklist de publicação

- [ ] HTTPS ativo antes de aplicar HSTS.
- [ ] Headers equivalentes configurados no provedor.
- [ ] CSP revisada para os domínios realmente usados.
- [ ] Nenhum token real em código, `.env.example` ou artefato.
- [ ] Showcase e laboratórios respondem 404 em Runtime e não vazam conteúdo no
  Static Export.
- [ ] Sitemap não inclui rotas internas.
- [ ] `npm audit` foi revisado e pendências registradas.
- [ ] Formulários e analytics foram revisados quanto a dados pessoais.
