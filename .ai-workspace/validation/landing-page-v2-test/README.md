# Landing Page V2.2 Test — Recriação Isolada (`fabricadelowticket.com/aulao/`)

Este diretório contém a **segunda execução isolada** do Teste Prático V2.2 do Agent Framework V2.2, completamente desacoplada do núcleo do framework e do WEB TEMPLATE (`src/`).

## Origem e Transparência
- **Referência analisada:** `https://fabricadelowticket.com/aulao/` (inspecionada via Playwright CLI + Chrome local em `evidences/reference/`).
- **1ª execução:** nenhum artefato de execução anterior foi encontrado no repositório.
- **Ativos visuais:** `hero-speaker.jpg`, `story-before.jpg` e `story-after.jpg` foram gerados localmente via Nano Banana integrado (`image-generator`) para evitar hotlink, consumo de créditos Higgsfield e redistribuição de fotos pessoais de terceiros.
- **Carrossel de provas sociais:** cartões demonstrativos estruturais (sem prints pessoais redistribuídos nem depoimentos/recibos fabricados).
- **Formulários:** operam **100% em modo demonstrativo local** (use `erro@exemplo.local` para testar o estado de erro simulado). Nenhum dado é enviado externamente.

## Como Executar o QA Local
```powershell
node .ai-workspace/validation/landing-page-v2-test/scripts/inspect-v2-test.mjs pass-1
```
*(No sandbox Windows, o servidor local `127.0.0.1` pode sofrer bloqueio `EACCES` / `ERR_NETWORK_ACCESS_DENIED`; siga o protocolo de `OPERATIONAL_ENVIRONMENT_GUIDE.md`.)*
