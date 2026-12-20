# WhatsApp

Configure `conversionConfig.whatsapp.phone` com número internacional aprovado,
sem inventar telefone. `createWhatsAppUrl` normaliza e valida 7–15 dígitos e
codifica a mensagem com `encodeURIComponent`. Intents disponíveis: `contact`,
`quote`, `appointment` e `service`.

Mensagens são limitadas e devem conter somente o necessário. O link abre nova
aba com `noopener noreferrer`; a ausência de número retorna `null` e não quebra
a página.
