# Relatório de conclusão — Sprint W7

## 1. Resumo executivo

A W7 auditou o template integrado nas dimensões de performance, acessibilidade e
segurança. Foram implementados validadores independentes, documentação prática,
headers por perfil de publicação e melhorias objetivas nos IDs e associações de
erros do formulário.

Não foram adicionadas dependências. O ambiente não possui navegador
automatizado, portanto não foram simuladas inspeções visuais, métricas Core Web
Vitals ou conformidade WCAG completa.

## 2. Auditoria de performance

### Evidências

- O template mantém Server Components por padrão.
- Não há fontes externas obrigatórias, scripts de terceiros ou imagens em
  `public/`.
- `next/image` é usado na galeria, com `width`, `height` e `alt`.
- Client Components estão restritos ao Header, formulário, links rastreáveis e
  painel de teste; o validador estrutural encontrou 4 arquivos Client Component.
- `npm run validate:performance` mediu aproximadamente 580,5 KiB no conjunto de chunks
  compilados atual e produziu aviso médio para investigação, sem afirmar que
  esse valor representa o JavaScript inicial de uma rota.

### Decisão

Não foram feitas otimizações arbitrárias de bundle. O valor inclui chunks
compartilhados do Next.js e precisa de medição por rota em navegador antes de
dividir ou remover componentes. O orçamento estrutural ficou documentado em
`docs/performance/BUDGET.md`.

### Core Web Vitals

Foram documentados LCP ≤ 2,5 s, INP ≤ 200 ms e CLS ≤ 0,1 como referências.
Nenhuma métrica foi declarada aprovada: não há navegador automatizado nem dados
de campo.

## 3. Melhorias implementadas

- `src/config/security.ts` centraliza headers Runtime.
- `next.config.ts` aplica headers no Runtime.
- `public/.htaccess` fornece headers para Static Export em Apache.
- `.env.example` documenta variáveis públicas e proíbe segredos em
  `NEXT_PUBLIC_`.
- `ContactForm` usa `useId()` para IDs únicos por instância.
- Erros de campos, select, textarea e consentimento usam associações ARIA
  específicas.
- Mensagem recebeu `required` semântico.
- Validadores independentes foram criados:
  - `validate:performance`
  - `validate:accessibility`
  - `validate:security`
  - `audit:quality`

## 4. Auditoria de acessibilidade

O validador confirmou idioma explícito, estado do menu mobile, foco visível,
reduced motion, imagens com alt, labels e estados de erro/status no formulário.
O CSS preserva `:focus-visible` e `prefers-reduced-motion`.

O formulário agora evita IDs duplicados quando duas instâncias aparecem na mesma
página, incluindo o showcase de conversão.

### Revisão visual manual

Foi verificada a disponibilidade de Chromium, Chrome, Edge, Playwright e binários
equivalentes; nenhum navegador automatizado estava disponível. Não houve
inspeção visual simulada nem captura falsa de evidência.

Permanece pendente a verificação real em 390 px, 768 px e 1440 px, zoom de 200%,
Tab/Shift+Tab, contraste por tema, reduced motion e leitor de tela. O roteiro
está em `docs/accessibility/MANUAL_CHECKLIST.md`.

## 5. Auditoria de segurança

- JSON-LD continua escapando `<` antes de `dangerouslySetInnerHTML`.
- URLs de WhatsApp continuam validadas e codificadas.
- Analytics continua filtrando nome, e-mail, telefone, mensagem e endereço.
- Não foram encontrados segredos em `.env.example`.
- Links externos de WhatsApp usam `noopener noreferrer`.
- Showcases continuam protegidos por `notFound()` em produção e validados pelos
  scripts de Runtime/Static.

### Headers

Runtime aplica:

- `X-Content-Type-Options: nosniff`
- `Referrer-Policy: strict-origin-when-cross-origin`
- `Permissions-Policy` restritiva para câmera, microfone e geolocalização
- `X-Frame-Options: DENY`
- HSTS para publicação integralmente HTTPS

Static Export recebe os mesmos headers por `.htaccess`, além de CSP conservadora.
Projetos que adicionarem analytics, fontes ou origens externas precisam revisar a
CSP antes da publicação. Vercel exige configuração equivalente no provedor.

## 6. Dependências e vulnerabilidades

Comandos executados:

- `npm audit`: 7 vulnerabilidades moderadas.
- `npm audit --omit=dev`: 0 vulnerabilidades.
- `npm ls typescript-eslint minimatch`: cadeia identificada em
  `eslint-config-next@16.4.6` → `typescript-eslint@8.72.2` →
  `@typescript-eslint/typescript-estree` → `minimatch@10.2.6`.
- `npm audit fix --dry-run`: não produziu correção segura aplicável sem alterar
  a cadeia.

As vulnerabilidades são transitivas de desenvolvimento e não foram ocultadas por
override. Permanecem pendentes para reavaliação quando `eslint-config-next`
publicar cadeia compatível.

## 7. Scripts de auditoria

Os validadores distinguem resultados estruturais de limitações de medição:

- `validate:performance`: Client Components, imagens e tamanho de chunks.
- `validate:accessibility`: contratos de idioma, menu, foco, formulário,
  imagens e reduced motion.
- `validate:security`: headers, ambiente, JSON-LD, URLs e analytics.
- `audit:quality`: executa os três validadores sem misturar seus diagnósticos.

## 8. Testes executados

| Comando | Resultado |
|---|---|
| `npm run validate:framework` | Aprovado |
| `npm run validate:design-system` | Aprovado |
| `npm run validate:components` | Aprovado |
| `npm run validate:seo` | Aprovado |
| `npm run validate:conversion` | Aprovado |
| `npm run validate:performance` | Aprovado com aviso médio de baseline |
| `npm run validate:accessibility` | Aprovado estruturalmente; navegador pendente |
| `npm run validate:security` | Aprovado |
| `npm run audit:quality` | Aprovado; limitações informadas |
| `npm run lint` | Aprovado |
| `npm run typecheck` | Aprovado |
| `npm run build:static` | Aprovado; `.htaccess` exportado |
| `npm run validate:static` | Aprovado; HTTP 200, headers e showcases verificados |
| `npm run build:runtime` | Aprovado |
| `npm run validate:runtime` | Aprovado; HTTP 200, headers, SEO e showcases verificados |
| `npm audit` | 7 moderadas transitivas de dev |
| `npm audit --omit=dev` | 0 vulnerabilidades |

## 9. Limitações e riscos residuais

- Não há medição real de LCP, INP ou CLS.
- Não há axe, Lighthouse, Playwright, pa11y ou leitor de tela disponível.
- Revisão visual manual das W3/W4/W7 permanece pendente.
- Homologação real em domínio/HTTPS permanece pendente.
- Sete vulnerabilidades moderadas transitivas de desenvolvimento permanecem.
- HSTS e CSP devem ser revisados conforme o provedor e integrações de cada site.

## 10. Decisões arquiteturais

As decisões W7 estão registradas em `docs/architecture/ARCHITECTURE_DECISIONS.md`:

- Headers separados para Runtime e Static Export.
- Auditorias estruturais sem dependências de navegador.
- Não forçar atualização transitiva insegura.

## 11. Recomendação para W8

Preparar starter kits somente após executar a inspeção visual manual e medir uma
rota representativa em navegador. Reutilizar os headers, contratos de
acessibilidade e validadores W7 em cada starter.
