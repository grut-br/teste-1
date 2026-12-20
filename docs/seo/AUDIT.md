# Auditoria automatizada

`npm run validate:seo` valida em fixture de domínio o HTML estático, title,
description, canonical, JSON-LD, sitemap e robots. Os validadores de build também
confirmam que showcases internos não são publicados.

Classifique achados como bloqueantes (metadata ausente, sitemap inválido,
canonical malformado), avisos (imagem social ausente quando opcional) ou
recomendações (melhorias de conteúdo). Ausência de endereço ou horário opcional
não é erro.
