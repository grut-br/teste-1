---
name: Application Security
description: Define autenticação, sessões, autorização RBAC/ABAC, validação server-side, proteções OWASP e auditoria de segurança aplicada
---

Aplique segurança em profundidade em APIs, SaaS, ERPs e aplicações web com
autenticação ou dados sensíveis. Nunca confie em validação ou ocultação de UI
como controle de segurança.

## 1. Autenticação e Sessões
- Armazene senhas apenas com hash forte adaptativo (Argon2id ou bcrypt com custo
  adequado); nunca em texto claro nem hashes rápidos (SHA/MD5).
- Em sessões baseadas em cookie, exija `HttpOnly`, `Secure` (produção),
  `SameSite=Lax/Strict` e rotação após login/mudança de privilégio.
- Em JWT/tokens, use expiração curta, validação estrita de assinatura/`alg`,
  mecanismo de revogação/rotação para refresh tokens e zero segredos no código.

## 2. Autorização, RBAC/ABAC e Isolamento
- Adote política **`deny-by-default`**: toda rota protegida exige verificação
  explícita de identidade e permissão no servidor.
- Valide **posse do recurso e escopo de tenant** em toda leitura/mutação por ID
  para impedir IDOR (Insecure Direct Object Reference).
- Em ERPs e SaaS administrativos, separe papéis (`roles`), permissões granulares
  e registre trilha de auditoria para ações sensíveis (criação/edição/exclusão).

## 3. Validação Server-Side e Proteções OWASP
- Valide e normalize 100% dos inputs (body, query, params, headers, uploads) na
  borda do servidor com schema estrito (ex.: `zod`) e rejeição de campos extras.
- Use queries parametrizadas/ORM seguro (anti-SQL Injection), escape contextual
  (anti-XSS), proteção CSRF em mutações baseadas em cookie e lista de permissões
  para URLs externas (anti-SSRF).
- Aplique rate limiting em login, recuperação de senha e endpoints públicos;
  mantenha CSP, `X-Content-Type-Options`, `Referrer-Policy` e segredos em
  variáveis de ambiente não versionadas.

## 4. Testes Negativos Obrigatórios
- Exija testes automatizados comprovando rejeição (`401` sem sessão, `403` sem
  permissão ou tenant incorreto, `400/422` em payload malformado) antes de aprovar.
