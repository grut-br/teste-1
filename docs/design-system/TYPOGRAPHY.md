# Tipografia

O sistema usa pilhas locais e de sistema por padrão para não depender de CDN:
`--font-heading`, `--font-body` e `--font-mono`. A escala responsiva usa
`clamp()` para display, H1, H2 e H3. Corpo, auxiliar e line-height são tokens
semânticos.

Uma nova fonte deve ser local, licenciada, justificar seu peso e ser testada no
Static Export. Preserve hierarquia semântica: o tamanho visual não substitui a
ordem correta de headings.
