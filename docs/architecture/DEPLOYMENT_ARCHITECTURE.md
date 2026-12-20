# Arquitetura de publicação

## Perfil Static Export

Comando:

```bash
npm run build:static
```

Artefato: `out/`. O conteúdo dessa pasta é o único material necessário para
upload em uma hospedagem tradicional. Em Hostinger Business ou HostGator, o
conteúdo deve ser enviado para a raiz pública do domínio (normalmente
`public_html/`), preservando a hierarquia de arquivos.

O build validado localmente contém `index.html`, assets compilados e recursos
públicos. A hospedagem real ainda precisa ser testada com domínio, HTTPS,
fallback de rotas e regras específicas da conta.

`out/.htaccess` contém headers para Apache quando `mod_headers` está disponível.
Em Hostinger Business e HostGator, envie o arquivo preservando o ponto inicial e
confirme HTTPS antes de aplicar HSTS. A CSP deve ser revisada se o projeto
adicionar analytics, fontes ou origens externas.

## Perfil Next.js Runtime

Comandos:

```bash
npm run build:runtime
npm run start
```

O processo precisa de Node.js e dos arquivos de build do Next.js. Na Vercel,
o projeto pode ser conectado ao repositório usando o comando de build padrão;
não há configuração exclusiva da Vercel no núcleo.

No Runtime, `next.config.ts` aplica headers de segurança. Em Vercel, valide os
headers no domínio publicado e mantenha as variáveis públicas opcionais no
ambiente do projeto; segredos privados nunca devem usar `NEXT_PUBLIC_`.

## Caminhos e recursos

O site deve usar caminhos públicos compatíveis com a raiz do domínio. Não há
subpath configurado nesta sprint. Imagens no Static Export são desotimizadas e
servidas como arquivos estáticos; no Runtime o comportamento nativo do Next.js
permanece disponível.

## Não garantido ainda

Não foi realizado deploy real em Hostinger Business, HostGator ou Vercel nesta
sprint. Portanto, esta sprint comprova os artefatos e a execução local, não a
estabilidade ou desempenho da infraestrutura de cada provedor.

## Matriz de compatibilidade W9

| Perfil | Hostinger/HostGator | Vercel | Evidência local |
|---|---|---|---|
| Static Export | Recomendado; upload de `out/` | Possível como arquivos estáticos | Build, `.htaccess`, rotas e SEO validados |
| Runtime | Somente com Node.js compatível | Recomendado | Build, `next start`, headers, SEO e 404 validados |

Nenhuma homologação externa foi executada nesta sprint.
