# Performance

## Baseline W7

O projeto usa Server Components por padrão, não possui fontes externas,
dependências de runtime adicionais ou imagens em `public/`, e mantém Client
Components restritos a Header, conversão e analytics de teste. O validador
`npm run validate:performance` verifica esse orçamento estrutural e o tamanho
total dos chunks compilados após o build.

Esse tamanho não é uma medição de JavaScript inicial por rota. LCP, INP e CLS
devem ser medidos em navegador, com dispositivo, rede e conteúdo representativos.
