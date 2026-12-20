# Governança do Projeto (Específica do WEB TEMPLATE)

> **Escopo de aplicação:** Este documento aplica-se **exclusivamente quando o projeto-alvo for o WEB TEMPLATE**. Para projetos independentes (SaaS, ERPs, APIs, dashboards, landing pages externas) ou projetos existentes, prevalece [`.agents/rules/AGENT_FRAMEWORK.md`](./AGENT_FRAMEWORK.md) e `.agents/workflows/init-project.md` (não impondo `Static Export`, `PROJECT_STATUS.md` nem restrições do boilerplate).

## Escopo no WEB TEMPLATE

O WEB TEMPLATE atende sites institucionais e landing pages baseados neste boilerplate. Não implementar dentro do WEB TEMPLATE, sem decisão explícita de escopo, CMS próprio, backend genérico, autenticação, painel administrativo, ERP, CRM ou multi-tenancy.

## Regras para agentes (somente WEB TEMPLATE)

1. Ler o roadmap e `PROJECT_STATUS.md` antes de iniciar uma sprint no WEB TEMPLATE.
2. Trabalhar somente no escopo autorizado da sprint atual.
3. Não antecipar Design System, SEO, componentes ou integrações de sprints futuras.
4. Preferir soluções simples, modulares e compatíveis com Static Export.
5. Não adicionar dependências sem justificar a necessidade e o impacto.
6. Preservar alterações existentes; investigar arquivos desconhecidos antes de
   modificar ou remover.
7. Atualizar documentação e status quando uma decisão mudar.
8. Uma sprint só pode ser marcada como concluída com evidências de validação.

## Compatibilidade de publicação (WEB TEMPLATE)

- **Static Export:** perfil prioritário para Hostinger Business, HostGator e
  hospedagens tradicionais compatíveis.
- **Next.js Runtime:** perfil alternativo para Vercel e ambientes com suporte
  adequado ao runtime do Next.js.

Nenhuma funcionalidade exclusiva de servidor deve ser introduzida no caminho
estático sem fallback, decisão documentada e validação ponta a ponta.
