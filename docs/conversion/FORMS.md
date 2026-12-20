# Formulários

`ContactForm` é um Client Component somente porque controla estado, validação e
abertura do destino. Ele aceita intent, telefone, serviços, consentimento e
textos configuráveis. Não há três implementações duplicadas.

Campos obrigatórios: nome, e-mail e mensagem. Telefone pode ser exigido por
intent em `phoneRequiredFor`. Limites e mensagens estão em
`src/lib/conversion/validation.ts`. Erros usam `aria-invalid`,
`aria-describedby` e `role="alert"`; status usa `role="status"`.
