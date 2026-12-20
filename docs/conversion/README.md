# Conversão e integrações

W6 mantém conteúdo, apresentação e integração separados. Conteúdo tipado fica
em `src/content/`; configuração comercial fica em `src/config/conversion.ts`;
componentes reutilizáveis ficam em `src/features/`.

O caminho padrão é local e sem backend: validar formulário → mostrar status →
gerar resumo mínimo → abrir WhatsApp → visitante confirmar o envio. O template
nunca apresenta esse fluxo como envio concluído em servidor.
