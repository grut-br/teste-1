# Analytics

`src/lib/analytics/events.ts` define uma API independente com adapter opcional.
Sem adapter, nenhum provedor externo é chamado. Eventos disponíveis incluem
`cta_click`, `whatsapp_click`, `form_start`, `form_validation_error`,
`form_submit_intent`, `contact_phone_click` e `contact_email_click`.

Não existe `form_submit_success`: abrir o WhatsApp não comprova envio. Adapters
reais devem ser carregados somente após a autorização aplicável e nunca devem
receber valores dos campos do formulário.
