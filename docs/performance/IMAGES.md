# Imagens

Use `next/image` com `width`/`height` ou proporção reservada, alt descritivo e
lazy loading por padrão. Imagens acima da dobra devem ser avaliadas
individualmente antes de usar prioridade. WebP/AVIF são recomendados quando o
asset e a hospedagem suportarem; não tornar uma API de otimização obrigatória.

No Static Export, `images.unoptimized` permanece ativo para não exigir servidor
Next.js. Assets sociais podem ser estáticos e devem ter URL pública válida na
configuração SEO.
