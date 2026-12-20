# Knowledge — Content

- Separe conteúdo e dados comerciais da camada de apresentação, independentemente da stack do projeto.
- **No WEB TEMPLATE:** conteúdo local vive em `src/content/` e configurações de negócio em `src/config/`; CMS futuro deve ser adaptador opcional sem contaminar o caminho `Static Export`. Consulte [`docs/architecture/CONTENT_ARCHITECTURE.md`](../../../docs/architecture/CONTENT_ARCHITECTURE.md).
- Em projetos independentes, respeite o modelo de dados ou conteúdo nativo do projeto-alvo.
