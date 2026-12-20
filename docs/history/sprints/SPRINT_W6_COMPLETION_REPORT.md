# Relatório de conclusão — Sprint W6

## 1. Resumo executivo

A W6 entregou infraestrutura reutilizável de conteúdo e conversão compatível
com Static Export e Next.js Runtime. O sistema oferece CTAs configuráveis,
WhatsApp com mensagens pré-preenchidas, formulário comercial validado no cliente
e analytics independente de fornecedor, sem CMS, banco, backend ou integração
externa fictícia.

## 2. Arquitetura de conteúdo

- `src/content/types.ts`: contrato tipado `SiteContent`.
- `src/content/site.ts`: conteúdo local de identidade, home, sobre, serviços e
  contato.
- `src/config/conversion.ts`: intents, mensagens WhatsApp, limites de formulário
  e configuração de analytics.
- `src/types/conversion.ts`: valores, erros e props do formulário.

Conteúdo permanece separado da apresentação e pode ser substituído por uma fonte
futura com o mesmo contrato. Dados de demonstração são identificados no
showcase e não foram usados como dados reais de produção.

## 3. Componentes e funcionalidades

- `src/features/conversion/TrackedLink.tsx`: link semântico com evento seguro.
- `src/features/whatsapp/WhatsAppButton.tsx`: CTA contextual para WhatsApp.
- `src/features/contact/ContactLinks.tsx`: telefone e e-mail opcionais.
- `src/features/contact/ContactForm.tsx`: formulário configurável para contato,
  orçamento e agendamento.
- `src/features/analytics/AnalyticsTestPanel.tsx`: teste local de evento.
- `CTASection` passou a aceitar `trackingId` sem duplicar estilos.
- `/conversion`: showcase interno com telefone fictício claramente identificado.

## 4. WhatsApp

`src/lib/conversion/whatsapp.ts` normaliza telefone internacional, rejeita
números ausentes ou fora de 7–15 dígitos, limita mensagens e usa
`encodeURIComponent`. Intents disponíveis: contato, orçamento, agendamento e
serviço. Links abrem nova aba com `noopener noreferrer`.

O formulário envia ao WhatsApp somente depois da validação local. O status
explica que a conversa foi preparada e que o visitante precisa confirmar o
envio. Nenhum envio real foi declarado ou testado.

## 5. Formulários e validação

A implementação manual tipada foi escolhida porque Zod não estava instalado e
não havia justificativa para nova dependência. São validados nome, e-mail,
telefone quando exigido, serviço opcional, mensagem mínima e limite de 1000
caracteres, consentimento desmarcado quando requerido e submissão duplicada.

Labels, `aria-invalid`, `aria-describedby`, `role="alert"`, `role="status"`,
foco visível e layout responsivo foram implementados. Não há persistência local
ou backend.

## 6. Analytics, consentimento e privacidade

`src/lib/analytics/events.ts` define `cta_click`, `whatsapp_click`, `form_start`,
`form_validation_error`, `form_submit_intent`, `contact_phone_click` e
`contact_email_click`. O adapter é opcional e a configuração padrão é
`enabled: false`/`provider: "none"`.

Chaves potencialmente pessoais como nome, e-mail, telefone, mensagem e endereço
são filtradas. Não existe `form_submit_success`, pois abrir o WhatsApp não prova
que houve envio. Consentimento é simples, opcional e não vem pré-selecionado;
isso é orientação técnica de minimização, não declaração de conformidade LGPD.

## 7. Static Export e Runtime

O build Static Export foi concluído e `validate:static` confirmou a página inicial
e a ausência de conteúdo publicado dos showcases. O build Runtime foi concluído e
`validate:runtime` confirmou HTTP 200 na aplicação e endpoints SEO, HTTP 404 nos
showcases `/components`, `/design-system` e `/conversion`.

## 8. Testes executados

| Comando | Resultado |
|---|---|
| `npm run validate:framework` | Aprovado |
| `npm run validate:design-system` | Aprovado |
| `npm run validate:components` | Aprovado |
| `npm run validate:seo` | Aprovado |
| `npm run validate:conversion` | Aprovado |
| `npm run lint` | Aprovado |
| `npm run typecheck` | Aprovado |
| `npm run build:static` | Aprovado com domínio fixture |
| `npm run validate:static` | Aprovado; showcase protegido |
| `npm run build:runtime` | Aprovado com domínio fixture |
| `npm run validate:runtime` | Aprovado; showcases HTTP 404 |
| `npm audit --omit=dev` | 0 vulnerabilidades de produção |

Também foram codificados no `validate:conversion` os cenários de contrato para
validação, URL WhatsApp, eventos seguros e proteção do showcase. Não foram
declarados testes de integração externa porque nenhuma integração externa foi
utilizada.

## 9. Dependências

Nenhuma dependência foi adicionada. A ausência de Zod foi uma decisão explícita
registrada em ADR-W6-003. As sete vulnerabilidades moderadas transitivas das
dependências de desenvolvimento permanecem pendentes e não foram atualizadas à
força.

## 10. Limitações e riscos

- WhatsApp depende de número comercial e confirmação do visitante.
- Analytics real e consentimento dependente de cookies ainda exigem adapter e
  política do projeto.
- Não há backend, envio de e-mail, CRM, CMS, banco ou armazenamento.
- Revisão visual manual W3/W4, homologação SEO real em domínio/HTTPS e auditoria
  de dependências de desenvolvimento continuam pendentes.
- Validações automatizadas não substituem testes manuais em mobile, teclado,
  zoom e leitor de tela.

## 11. Recomendação para W7

Executar refinamento visual e auditoria integrada de acessibilidade, performance,
SEO e componentes; depois preparar starters sem transformar os fluxos W6 em
integrações externas obrigatórias.
