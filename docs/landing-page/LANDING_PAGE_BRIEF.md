# Briefing Comercial e Técnico — Landing Page Alvo

**Projeto base:** WEB TEMPLATE  
**Data de criação:** 2026-12-06  
**Status do briefing:** **Pendente de aprovação do cliente / usuário**  
**Fonte:** Auditoria integral do repositório (`src/config/`, `src/content/`, `docs/`, `.ai-workspace/`, `README.md`, `GETTING_STARTED.md`).

> **Regra aplicada:** Nenhum briefing comercial específico foi encontrado no repositório. Conforme governança do projeto, nenhuma empresa, produto, público, depoimento, resultado ou domínio comercial foi inventado.

---

## 1. Fatos Confirmados (encontrados no repositório)

| Item | Estado confirmado no repositório | Arquivo de origem |
|---|---|---|
| Nome neutro do boilerplate | `WEB TEMPLATE` | `src/config/site.ts` |
| Perfil de publicação prioritário | `Static Export` (`output: "export"`, `images: { unoptimized: true }`, hospedagem alvo inicial Hostinger Business) | `src/config/site.ts`, `next.config.ts`, `PROJECT_STATUS.md` |
| Perfil alternativo | `Next.js Runtime` (`next build` + `next start`, compatível com Vercel/Node.js) | `next.config.ts`, `PROJECT_STATUS.md` |
| Idioma e localidade padrão | `pt-BR` | `src/config/site.ts`, `src/config/seo.ts`, `src/app/layout.tsx` |
| Stack técnica | Next.js `16.4.6` (Turbopack com `workerThreads`), React `19.3.1`, Tailwind CSS `4.3.5`, TypeScript `6.0.3` | `package.json`, `next.config.ts` |
| Temas visuais disponíveis no Design System | `clinic` (padrão atual), `editorial`, `technology` | `src/config/visual.ts`, `src/styles/globals.css` |
| Starter Kits disponíveis | `institutional`, `landing`, `clinic`, `professional`, `local-business` (protegidos por `notFound()` em produção) | `src/starter-kits/catalog.ts`, `src/app/starter-kits/[kit]/page.tsx` |
| Estratégia de conversão padrão | Sem backend próprio: formulário local (`ContactForm`) → resumo → abertura do WhatsApp (`https://wa.me/...`) para confirmação manual | `src/config/conversion.ts`, `src/features/contact/ContactForm.tsx` |
| Governança de analytics | Desligado por padrão (`enabled: false`, `provider: "none"`, `requiresConsent: true`); `trackEvent` filtra PII | `src/config/conversion.ts`, `src/lib/analytics/events.ts` |
| Segurança / CSP | CSP coerente entre Runtime (`src/config/security.ts`) e Static Export (`public/.htaccess`); apenas `'self'` e `https://wa.me` liberados | `src/config/security.ts`, `public/.htaccess` |
| Indexação | `seoConfig.indexable = true` apenas para `/`; `/components`, `/design-system`, `/conversion`, `/starter-kits` e `/api/` bloqueados em `robots.ts` | `src/config/seo.ts`, `src/app/robots.ts` |

---

## 2. Lacunas e Decisões Pendentes (bloqueiam configuração comercial definitiva)

As informações abaixo estão **ausentes** no repositório e precisam ser informadas ou aprovadas pelo usuário antes de substituir os arquivos de configuração neutros na Sprint T3:

| # | Campo necessário | Situação atual | Onde será aplicado após aprovação |
|---|---|---|---|
| 1 | **Nome comercial da marca** | Neutro (`WEB TEMPLATE`) | `src/config/site.ts`, `src/config/seo.ts` |
| 2 | **Segmento de atuação** | Não definido | `src/config/seo.ts` (`business.type`), `src/content/` |
| 3 | **Público-alvo** | Não definido | Briefing / copy da landing page (`src/content/`) |
| 4 | **Problema principal do público** | Não definido | Hero e proposta de valor (`src/content/`) |
| 5 | **Produto ou serviço oferecido** | Não definido (`services: []`) | `src/content/`, Schema.org `Service` |
| 6 | **Proposta de valor** | Neutra (`"Base modular..."`) | Hero / metadata description |
| 7 | **Diferenciais comprováveis** | Não definidos | Seção de benefícios / prova |
| 8 | **Objetivo principal da landing page** | Não definido | Estrutura de seções e meta de conversão |
| 9 | **CTA principal** | Não definido | Hero e `CTASection` |
| 10 | **Canal de conversão e número/destino real** | Vazio (`whatsapp.phone: ""`, `email: ""`, `phone: ""`) | `src/config/conversion.ts`, `src/config/site.ts`, `.env` |
| 11 | **Tom de voz editorial** | Não definido | Copy de todas as seções |
| 12 | **Identidade visual escolhida** | `clinic` como neutro no `site.ts` | `src/config/site.ts` (`visualTheme`), `src/styles/globals.css` |
| 13 | **Referências visuais e ativos aprovados** | Sem imagens de cliente em `public/` | `public/images/`, seção Hero/Galeria |
| 14 | **Domínio público previsto** | Vazio (`url: ""`, `NEXT_PUBLIC_SITE_URL` não definido) | `src/config/site.ts`, `src/config/seo.ts`, `.env` |
| 15 | **Integrações externas autorizadas (analytics, vídeo, CRM/form)** | Nenhuma ativa (`analytics.enabled: false`) | `src/config/conversion.ts`, `src/config/security.ts`, `public/.htaccess` |

---

## 3. Hipóteses e Sugestões (separadas dos fatos confirmados)

> Os itens abaixo são **recomendações técnicas iniciais**, não decisões aprovadas:

1. **Base de composição sugerida:** Caso a página alvo seja uma oferta única orientada à captação direta, recomenda-se derivar da estrutura do Starter Kit `landing` (`Hero` → `Benefícios` → `Como funciona` → `FAQ` → `Formulário/CTA`), mantendo apenas as seções com conteúdo real aprovado (ou adaptar para `clinic` / `professional` / `local-business` se o negócio exigir).
2. **Perfil de deploy sugerido:** Manter `Static Export` como padrão prioritário para hospedagem tradicional (Hostinger Business), migrando para `Next.js Runtime` apenas se o escopo aprovado exigir rotas dinâmicas de servidor ou middleware.
3. **Conversão sugerida:** Utilizar o fluxo local sem backend (`ContactForm` + WhatsApp com consentimento explícito) até que exista endpoint CRM ou serviço externo aprovado e configurado na CSP.
4. **Identidade visual sugerida:** Definir paleta, tipografia e direção visual própria na Sprint T3 após aprovação do briefing (não manter os tokens genéricos do tema de demonstração se a marca tiver manual próprio).

---

## 4. Impacto nas Configurações da Sprint T2

Por não haver briefing comercial aprovado nesta etapa:
- `src/config/site.ts`, `src/config/seo.ts`, `src/config/conversion.ts` e `src/config/security.ts` são **mantidos em estado neutro, seguro e validado**, sem dados comerciais inventados, sem placeholders de terceiros e sem origens externas desnecessárias na CSP.
- Nenhuma rota comercial definitiva foi criada na T2; a baseline de performance, responsividade e acessibilidade é medida sobre a Homepage `/` (produção) e os cinco Starter Kits demonstrativos.

