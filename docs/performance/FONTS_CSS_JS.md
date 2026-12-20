# Fontes, CSS e JavaScript

A estratégia system-first da W3 é preservada: não há fontes externas
obrigatórias. CSS usa tokens semânticos e um stylesheet global; evitar duplicar
variantes e adicionar bibliotecas para problemas resolvíveis por CSS.

Interatividade permanece em Client Components somente quando precisa de estado ou
API do navegador. Header, formulário, links rastreáveis e painel de teste são
exceções justificadas; se analytics não estiver configurado, nenhum script
externo é carregado.
