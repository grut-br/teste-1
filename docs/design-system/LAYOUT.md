# Layout e responsividade

`Container` limita largura e centraliza conteúdo; `Stack` controla ritmo
vertical. O sistema é mobile-first, usa `min()`/`clamp()` e um breakpoint de
tablet em `48rem`. O token `--content-max` e `--section-gap` permitem páginas
compactas ou editoriais sem valores rígidos espalhados.

Valide 320–390 px, 768 px e 1280–1440 px. Prefira fluxo CSS, grid e flex a
medições em JavaScript.
