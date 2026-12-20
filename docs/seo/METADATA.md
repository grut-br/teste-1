# Metadata API e canonical

Use `createSiteMetadata()` no layout e `createPageMetadata({ path, title,
description, image, indexable })` em páginas que precisam de override. O helper
gera title, description, robots, canonical, Open Graph e Twitter/X Cards.

Canonical remove query/hash e normaliza barras. Sem domínio público válido não
é emitido canonical; `localhost` também não é aceito em produção.
