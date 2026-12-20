# Motion

O contrato está em `globals.css`: `--duration-fast`, `--duration-standard` e
`--ease-standard`. Interações usam apenas `transform`, cor, borda e opacity;
`transition: all` é proibido. O Button tem feedback hover/active e todos os
movimentos são neutralizados ou reduzidos em `prefers-reduced-motion`.

Não há biblioteca de motion. Animações futuras só devem ser introduzidas quando
explicarem uma mudança ou derem feedback útil.
