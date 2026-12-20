# Matriz de compatibilidade

| Recurso | Static Export | Next.js Runtime | Classificação / observação |
|---|---|---|---|
| Páginas institucionais | Sim | Sim | Nativo; validado localmente |
| Landing pages | Sim | Sim | Nativo; validado localmente |
| Rotas estáticas | Sim | Sim | Nativo |
| Rotas dinâmicas | Sim, com parâmetros gerados no build | Sim | Configuração; validar cada rota |
| Metadata API | Sim para dados gerados no build | Sim | Configuração; validar HTML |
| Sitemap | Sim se gerado como arquivo no build | Sim | Configuração ou serviço externo |
| Robots | Sim se gerado como arquivo no build | Sim | Configuração ou serviço externo |
| Imagens | Sim com `images.unoptimized` | Sim | Configuração; otimização Runtime |
| Fontes locais | Sim | Sim | Nativo |
| Formulários externos | Sim | Sim | Requer serviço externo |
| WhatsApp | Sim | Sim | Link externo; integração futura |
| API Routes | Não | Sim | Exclusivo do Runtime |
| Server Actions | Não | Sim | Exclusivo do Runtime |
| Middleware | Não como execução de servidor | Sim | Não recomendado no Static Export |
| Cookies de servidor | Não | Sim | Exclusivo do Runtime |
| ISR | Não | Sim | Exclusivo do Runtime |
| Banco de dados | Não necessário | Opcional | Fora do núcleo |
| CMS | Sim via conteúdo pré-gerado | Sim | CMS externo; não instalado |

As classificações refletem Next.js `16.4.6` e devem ser revalidadas quando a
versão principal for atualizada.
