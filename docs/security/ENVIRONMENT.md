# Variáveis e segredos

`NEXT_PUBLIC_SITE_URL` e `NEXT_PUBLIC_WHATSAPP_NUMBER` são públicos e opcionais;
sem eles o build continua seguro. `NEXT_PUBLIC_ANALYTICS_ID` é apenas um ponto
de configuração futuro e não ativa analytics sozinho.

Tokens privados, chaves de API e segredos nunca devem usar `NEXT_PUBLIC_` nem ser
colocados em `.env.example`, logs ou conteúdo. A ausência de variáveis opcionais
não deve quebrar Static Export ou Runtime.
