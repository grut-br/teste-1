# Arquitetura de conteúdo

## Conteúdo local (padrão)

Conteúdo específico do site deve ficar em `src/content/`, separado da lógica de
renderização. Arquivos TypeScript são adequados quando o conteúdo precisa de
tipos ou pequenas transformações; arquivos JSON/MD poderão ser adotados quando
facilitarem a edição por pessoas não técnicas.

`src/content/site.ts` é o ponto inicial criado na W1. A configuração operacional
e de marca fica em `src/config/site.ts`, evitando espalhar dados do cliente por
componentes.

Na W6, `src/content/types.ts` define o contrato `SiteContent` para identidade,
home, sobre, serviços e contato. Configurações de conversão ficam separadas em
`src/config/conversion.ts`; os componentes não devem conter copy de cliente nem
dados comerciais reais. Conteúdo de demonstração deve permanecer explícito e
separado de produção.

## Estratégia híbrida

O núcleo deve aceitar conteúdo local pré-gerado e, futuramente, uma fonte externa
por meio de uma camada de leitura com o mesmo contrato. A integração com CMS não
é instalada nem implementada nesta sprint. No Static Export, o conteúdo externo
precisa ser obtido durante o build; no Runtime, poderá ser obtido em execução.

## Limitações

Não há painel administrativo, banco de dados ou edição em produção. Alterações
de conteúdo local exigem novo build e publicação. Um CMS futuro não deve vazar
dependências de servidor para projetos que escolherem Static Export.
