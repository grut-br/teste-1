# Início rápido

## 1. Criar o projeto

Clone ou copie o WEB TEMPLATE, instale as dependências e inicie o ambiente:

```bash
npm install
npm run dev
```

## 2. Selecionar o Starter Kit

Use `docs/starter-kits/GETTING_STARTED.md` e selecione o catálogo em
`src/starter-kits/catalog.ts` considerando briefing, objetivo, complexidade,
conteúdo disponível e ação comercial. Não escolha somente pelo setor.

## 3. Adaptar o projeto

1. Faça o briefing e defina páginas necessárias.
2. Configure identidade visual em `src/config/site.ts` e `src/config/visual.ts`.
3. Substitua o conteúdo fictício em `src/content/`.
4. Configure SEO e domínio em `src/config/seo.ts`/`NEXT_PUBLIC_SITE_URL`.
5. Configure telefone, WhatsApp e CTAs em `src/config/conversion.ts`.
6. Remova seções sem conteúdo real.
7. Mantenha analytics desligado até haver autorização e configuração.

## 4. Validar e publicar

Execute os validadores do README, depois escolha:

- **Static Export:** `npm run build:static`; publique o conteúdo de `out/`.
- **Runtime:** `npm run build:runtime` e `npm run start`; requer Node.js.

Use `docs/starter-kits/CHECKLIST.md` para a entrega comercial. Homologação
visual, Core Web Vitals e deploy em provedor exigem execução externa quando as
ferramentas não estiverem disponíveis localmente.
