---
name: SEO Engineering
description: Audita SEO técnico, semântico, local, metadata, indexação e Lighthouse SEO
---

## Núcleo Agnóstico

Implemente e audite SEO técnico, semântico e local com base em dados reais fornecidos pelo projeto — **sem pressupor arquivos, rotas ou scripts de um boilerplate específico**.

- Verifique `<title>`, `<meta name="description">`, `canonical`, Open Graph, hierarquia única e coerente de headings (`h1`–`h6`), links descritivos, `sitemap.xml`, `robots.txt`, marcação `Schema.org` (JSON-LD) e sinais locais verificáveis.
- Diferencie claramente o modelo de entrega do projeto (**publicação estática**, **SSR/Runtime** ou **serviço externo**) ao definir geração de metadados, `robots` e rotas indexáveis.
- Solicite dados comerciais/locais ausentes em vez de inventá-los, use especificações oficiais e nunca prometa posicionamento ou ranking.
- **Ferramentas e navegação:**
  - **`Context7` MCP:** consulte documentação oficial atualizada de SEO técnico e da API da stack detectada (após pre-flight no `AI_CAPABILITY_REGISTRY.md`).
  - **Inspeção de código:** utilize `Select-String` (prioritário no Windows PowerShell; `rg` apenas se disponível no PATH) e `read_file`. **Nunca recomende ou tente acionar `Serena MCP` enquanto permanecer desabilitada no Registry.**
- **Auditoria:** combine validação estrutural de HTML/metadados com auditoria automatizada (ex.: Lighthouse SEO quando disponível e aplicável ao ambiente).

## Adaptações WEB TEMPLATE

Exclusivamente quando o projeto for o **WEB TEMPLATE** (ou suas estruturas tiverem sido detectadas):

- Utilize `src/config/seo.ts` e `src/lib/seo/` antes de criar lógica nova de metadados ou JSON-LD.
- Combine `npm run validate:seo` (contratos estáticos do boilerplate) com `npm run audit:lighthouse`.

## Projetos Independentes

- Em projetos independentes, adapte a estratégia de SEO à stack detectada:
  - **Next.js / frameworks SSR ou SSG:** utilize a Metadata API / mecanismo nativo de `<head>` e rotas de `sitemap`/`robots` do próprio framework.
  - **HTML/CSS/JS estático ou sites PHP:** declare `<title>`, `description`, `canonical`, Open Graph e `<script type="application/ld+json">` diretamente no HTML e configure `robots.txt`/`sitemap.xml` compatíveis com a hospedagem.
- **Nunca** exija `src/config/seo.ts`, `src/lib/seo/` ou `npm run validate:seo` fora do WEB TEMPLATE; execute apenas auditorias disponíveis no projeto ou no ambiente (como Lighthouse CI, respeitando restrições de loopback do Registry).
