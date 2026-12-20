# SECURITY PLAN — SERVICEHUB Independent SaaS Pilot

Documento elaborado conforme a skill `application-security`, mantendo distinção explícita e honesta entre o que está **implementado e testado no PoC**, o que está **planejado para produção** e o que **não foi testado** nesta sprint.

---

## 1. Modelo de Segurança em Profundidade

### 1.1 Política `deny-by-default` e Autenticação
- **PoC Executável:** Todo endpoint de negócio (`/api/v1/*`) exige cabeçalho `Authorization: Bearer <token>`. O token é verificado com assinatura HMAC-SHA256 via `crypto.timingSafeEqual`, validação de algoritmo/formato e verificação de expiração (`exp`).
- **Segredo do Token:** Jamais hardcoded no código. No boot do servidor, um segredo efêmero em memória é aceito apenas em ambiente não produtivo para execução local; quando `NODE_ENV=production`, a ausência de `SERVICEHUB_TOKEN_SECRET` válido (>= 32 caracteres) causa falha imediata (`fail-fast`).
- **Regra Autoritativa de Papel/Tenant:** O servidor **não** confia cegamente em papel enviado por payload nem dispensa verificação de vínculo. Após validar `sub` (userId) e `orgId` do token assinado, a aplicação consulta a tabela `memberships` (`WHERE user_id = ? AND organization_id = ? AND is_active = 1`) e o status ativo da organização/usuário no banco antes de autorizar qualquer operação.
- **Produção Alvo (Planejado):** Autenticação completa com Argon2id (`argon2`) ou `node:crypto.scrypt` para senhas, sessões `HttpOnly` + `Secure` + `SameSite=Lax` com rotação pós-login ou JWT curto com refresh rotation/revogação (ou Supabase Auth).

### 1.2 Autorização RBAC & Isolamento Multi-Tenant (Anti-IDOR)
- Matriz RBAC explícita em `src/domain/service-order.ts`:
  - `service_order:create` -> `owner`, `admin`, `technician` (`viewer` bloqueado com `403 FORBIDDEN`).
  - `service_order:read` -> `owner`, `admin`, `technician`, `viewer`.
- **Prevenção contra IDOR e vazamento cross-tenant:**
  - `GET /api/v1/service-orders` força `WHERE organization_id = ?` usando exclusivamente o `organizationId` resolvido no contexto autenticado.
  - `GET /api/v1/service-orders/:id` executa `WHERE id = ? AND organization_id = ?`, retornando `404 NOT_FOUND` tanto quando a OS não existe quanto quando pertence a outra organização (impedindo enumeração de IDs entre tenants).
  - Em `POST /api/v1/service-orders`, enviar `organizationId` ou `createdByUserId` no body JSON é rejeitado pela validação estrita de campos desconhecidos (`422 VALIDATION_ERROR`).

### 1.3 Validação Server-Side & Proteções OWASP
- **Validação Estrita na Borda:** Todos os campos (`title`, `description`, `customerName`, `priority`, parâmetros de paginação/filtro) passam por validação de tipo, tamanho, normalização e whitelist de campos. Propriedades extras ou inesperadas (incluindo tentativas de mass assignment como `role`, `organizationId`, `status`, `orderNumber`) são rejeitadas com `422`.
- **Prevenção contra SQL Injection:** 100% das queries em `sqlite-repository.ts` utilizam placeholders parametrizados (`?`). `PRAGMA foreign_keys = ON` garante integridade referencial no motor SQLite.
- **Tratamento Seguro de Erros:** Exceções inesperadas retornam HTTP `500` com `{ error: { code: "INTERNAL_ERROR", message: "Erro interno do servidor.", requestId } }`, registrando detalhes internamente no logger sem jamais enviar `stack`, mensagens de driver SQL ou paths de arquivo ao cliente.
- **Headers Defensivos e Limite de Payload:** Respostas incluem `X-Content-Type-Options: nosniff`, `Referrer-Policy: no-referrer`, `Cache-Control: no-store` e `x-request-id`; leitura de body limitada a `64 KiB` (`413`/`400`).
- **Logs Sem Segredos/PII:** `infrastructure/logger.ts` redige automaticamente chaves como `authorization`, `token`, `secret`, `password`, `passwordHash` antes de serializar JSON.

---

## 2. Matriz Honesta de Controles: Implementado vs Planejado vs Não Testado

| Controle de Segurança | Estado Atual na Sprint A2 | Evidência / Observação |
|---|---|---|
| Rejeição `401` sem `Authorization` / token inválido ou expirado | **Implementado no PoC** | Verificado em teste de integração HTTP |
| Verificação HMAC-SHA256 com `timingSafeEqual` e zero segredo hardcoded | **Implementado no PoC** | `src/application/auth-context.ts` + `src/index.ts` |
| Resolução autoritativa de `membership` + `organization` ativa no DB | **Implementado no PoC** | `sqlite-repository.ts` + teste negativo |
| RBAC `deny-by-default` (`viewer` bloqueado em criação -> `403`) | **Implementado no PoC** | Testes unitário + integração HTTP |
| Isolamento multi-tenant (`WHERE organization_id = ?`) + anti-IDOR (`404`) | **Implementado no PoC** | Teste cross-tenant Org A vs Org B |
| Validação server-side estrita (rejeição de campos extras/mass assignment -> `422`) | **Implementado no PoC** | Testes unitário + integração HTTP |
| Queries 100% parametrizadas (`?`) / proteção contra SQL Injection | **Implementado no PoC** | Teste com payload `' OR 1=1 --` |
| Envelope de erro padrão sem stack trace / sem vazamento SQL (`500`) | **Implementado no PoC** | Teste unitário + integração com falha simulada |
| Logger JSON com redação de `authorization`/`token`/`secret`/`password` | **Implementado no PoC** | Teste unitário de redação no logger |
| Headers defensivos básicos (`nosniff`, `no-referrer`, `no-store`) + limite `64 KiB` | **Implementado no PoC** | `src/http/server.ts` |
| Fluxo de Login/Signup com Argon2id/scrypt e cookie `HttpOnly`/`SameSite` | **Planejado (Não implementado)** | Aguarda aprovação de stack de produção |
| Rotação e revogação de refresh tokens / tabela `sessions` ativa | **Planejado (Não implementado)** | Documentado em `ARCHITECTURE.md` |
| Rate limiting por IP / rota (`@fastify/rate-limit`) | **Planejado (Não implementado)** | A instalar no projeto alvo após aprovação |
| PostgreSQL Row-Level Security (RLS) como segunda barreira em profundidade | **Planejado (Não implementado)** | Padrão validado via `Context7` (`/websites/supabase`) |
| Proteção CSRF e CSP completa para interface web | **Planejado (Não implementado)** | Aplicável quando houver frontend web |
| Teste de carga / DDoS, pentest externo e rotação real de KMS/Vault | **Não testado** | Fora do escopo do piloto local A2 |
