# API CONTRACT — SERVICEHUB Independent SaaS Pilot

**Versão:** `v1`  
**Content-Type:** `application/json; charset=utf-8`  
**Rastreabilidade:** Toda resposta retorna o cabeçalho `x-request-id` (propagado se enviado em formato seguro ou gerado via `crypto.randomUUID()`).

---

## 1. Envelope Único de Erro

Qualquer resposta `4xx` ou `5xx` segue estritamente o formato:

```json
{
  "error": {
    "code": "VALIDATION_ERROR",
    "message": "Dados de entrada inválidos.",
    "details": [
      { "field": "title", "message": "title deve ter entre 3 e 140 caracteres." }
    ],
    "requestId": "6f7b9e6c-1b2a-4c3e-8d2f-4b5a6c7d8e9f"
  }
}
```

- `details` é opcional (presente em erros de validação `422`).
- Nunca são incluídos `stack`, queries SQL ou variáveis de ambiente.

### Códigos HTTP Padronizados
| HTTP | `error.code` | Significado |
|---|---|---|
| `400` | `BAD_REQUEST` / `INVALID_JSON` | JSON malformado, body não-objeto ou ID/query inválido |
| `401` | `UNAUTHENTICATED` | Ausência de Bearer token, assinatura inválida ou token expirado |
| `403` | `FORBIDDEN` | Usuário sem vínculo ativo na organização ou sem permissão RBAC |
| `404` | `NOT_FOUND` | Rota inexistente ou OS inexistente no escopo da organização autenticada |
| `413` | `PAYLOAD_TOO_LARGE` | Corpo excede `64 KiB` |
| `422` | `VALIDATION_ERROR` | Falha de regra de campo ou presença de campos extras não permitidos |
| `500` | `INTERNAL_ERROR` | Falha inesperada sem exposição de detalhes internos |

---

## 2. Endpoints Implementados no PoC

### 2.1 `GET /health` *(Público — Liveness/Readiness)*
- **Resposta `200 OK`:**
```json
{
  "status": "ok",
  "service": "servicehub-pilot",
  "persistence": "sqlite",
  "timestamp": "2026-12-06T22:15:00.000Z"
}
```

### 2.2 `POST /api/v1/service-orders` *(Autenticado — Permissão `service_order:create`)*
- **Headers:** `Authorization: Bearer <token>`
- **Body (estrito — campos desconhecidos retornam `422`):**
```json
{
  "title": "Troca de compressor unidade B",
  "description": "Equipamento apresentou falha intermitente na partida.",
  "customerName": "Clínica Central Ltda",
  "priority": "high"
}
```
  - `title`: string obrigatória, `3..140` caracteres (trim aplicado).
  - `description`: string obrigatória, `5..2000` caracteres (trim aplicado).
  - `customerName`: string obrigatória, `2..120` caracteres (trim aplicado).
  - `priority`: enum opcional (`low | medium | high | urgent`, padrão `"medium"`).
- **Resposta `201 Created`:**
```json
{
  "data": {
    "id": "so_...",
    "organizationId": "org_...",
    "orderNumber": 1,
    "title": "Troca de compressor unidade B",
    "description": "Equipamento apresentou falha intermitente na partida.",
    "customerName": "Clínica Central Ltda",
    "priority": "high",
    "status": "open",
    "createdByUserId": "usr_...",
    "createdAt": "2026-12-06T22:15:01.000Z",
    "updatedAt": "2026-12-06T22:15:01.000Z"
  },
  "requestId": "..."
}
```
- **Erros possíveis:** `400`, `401`, `403`, `413`, `422`, `500`.

### 2.3 `GET /api/v1/service-orders` *(Autenticado — Permissão `service_order:read`)*
- **Headers:** `Authorization: Bearer <token>`
- **Query Params (estritos — chaves desconhecidas retornam `422`):**
  - `status` *(opcional)*: `open | in_progress | completed | cancelled`
  - `limit` *(opcional)*: inteiro entre `1` e `100` (padrão `20`)
- **Resposta `200 OK`:** Retornada **exclusivamente** para a organização resolvida no contexto autenticado:
```json
{
  "data": [
    {
      "id": "so_...",
      "organizationId": "org_...",
      "orderNumber": 1,
      "title": "Troca de compressor unidade B",
      "description": "Equipamento apresentou falha intermitente na partida.",
      "customerName": "Clínica Central Ltda",
      "priority": "high",
      "status": "open",
      "createdByUserId": "usr_...",
      "createdAt": "2026-12-06T22:15:01.000Z",
      "updatedAt": "2026-12-06T22:15:01.000Z"
    }
  ],
  "meta": {
    "limit": 20,
    "count": 1
  },
  "requestId": "..."
}
```

### 2.4 `GET /api/v1/service-orders/:id` *(Autenticado — Permissão `service_order:read`)*
- **Headers:** `Authorization: Bearer <token>`
- **Comportamento Anti-IDOR:** Consulta `WHERE id = ? AND organization_id = ?`. Se o ID pertencer a outra organização, retorna `404 NOT_FOUND`.
- **Resposta `200 OK`:** `{ "data": { ... }, "requestId": "..." }`.

---

## 3. Endpoints Planejados (Etapa Pós-Aprovação)

| Método e Rota | Permissão | Objetivo |
|---|---|---|
| `POST /api/v1/auth/login` | Público (c/ rate limit) | Autenticação por e-mail/senha (Argon2id/scrypt) e emissão de sessão |
| `POST /api/v1/auth/logout` | Autenticado | Revogação explícita da sessão |
| `PATCH /api/v1/service-orders/:id/status` | `service_order:update_status` | Transição controlada de estados da OS + registro em `audit_logs` |
| `POST /api/v1/organizations/members` | `membership:manage` (`owner`/`admin`) | Convite e alteração de papéis dentro do tenant |
