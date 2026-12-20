# FRAMEWORK GAP ANALYSIS A2 — Lacunas Reais Identificadas em Operação

Esta análise consolida exclusivamente lacunas **observadas na prática** durante a inicialização e execução do projeto-piloto `SERVICEHUB` na Sprint A2.

---

## 1. Lacunas de Organização / Papéis do Framework

1. **Ausência de subagente especialista em Backend e Segurança (Confirmado na prática):**
   - **Observado:** Na Fase 1, o `manager` identificou corretamente a lacuna de `backend-specialist` e `security-specialist`, e o código das Fases 2–4 precisou ser conduzido manualmente pelo coordenador aplicando `backend-architecture` + `application-security` + `context7`.
   - **Impacto:** O roteamento e os critérios de qualidade existem nas skills, mas não há um papel dedicado isolado para revisão cruzada independente entre quem projeta a API/banco e quem audita segurança.

---

## 2. Lacunas de Isolamento Técnico no Mesmo Repositório

2. **Root `tsconfig.json` e `eslint.config.mjs` capturam arquivos `.ts` dentro de `.ai-workspace/`:**
   - **Observado:** O `tsconfig.json` da raiz usa `"include": ["**/*.ts", "**/*.tsx"]` e `eslint.config.mjs` executa `eslint .` ignorando apenas `.next/**`, `out/**` e `node_modules/**`.
   - **Impacto:**
     - Se um projeto piloto dentro de `.ai-workspace/validation/...` gerar artefatos `dist/*.js` localmente, o `eslint .` da raiz tenta lintá-los.
     - Se usar imports `.ts`, o `tsc --noEmit` da raiz falha (`TS5097`).
     - Foi necessário contornar usando imports `.js`, escrevendo estritamente sob as regras do ESLint Next/TS da raiz e compilando para `os.tmpdir()`.
   - **Conclusão operacional:** Para projetos reais após `/init-project`, criar em **repositório/pasta externa irmã** (ex.: `../servicehub`) é muito mais limpo do que hospedar subprojetos dentro da árvore do `web-template`.

3. **Comportamento do TypeScript `6.0.3` com `"types"`:**
   - **Observado:** O `tsc -p .../tsconfig.json --noEmit` falhou inicialmente com `TS2591` (`node:crypto`, `Buffer`, `process`) até explicitar `"types": ["node"]` no `tsconfig.json` do piloto.
   - **Recomendação:** Documentar na skill `backend-architecture` ou template de `tsconfig.json` de projetos Node/TS que o TypeScript `6.x` exige `"types": ["node"]` explícito.

---

## 3. Divergências entre Documentação/Registry e Ambiente Real

4. **`AI_CAPABILITY_REGISTRY.md` cita `rg` (ripgrep) como fallback, mas `rg` não está instalado no PATH:**
   - **Observado:** O fallback real disponível no Windows PowerShell 5.1 deste ambiente é apenas `Select-String` + `read_file` + `tsc`.

5. **Status da CLI `higgsfield` no sandbox difere do esperado:**
   - **Observado:** Embora a CLI esteja autenticada fora do sandbox, dentro do sandbox `higgsfield account status` falha com `Acesso negado` ao tentar abrir `C:\Users\lucas\.config\higgsfield\config.json` (fora do workspace).

6. **Loopback HTTP (`127.0.0.1`) bloqueado dentro do sandbox Windows:**
   - **Observado:** Os 6 testes unitários rodaram no sandbox, mas todos os 5 testes de integração `node:http` falharam com `connect EACCES 127.0.0.1:<port>` até reexecução com `BypassSandbox: true`. Isso afeta qualquer teste de API HTTP local de backend futuro.

7. **Servidores MCP duplicados expostos simultaneamente:**
   - **Observado:** O ambiente lista `context7` e `mcp-integrations_context7`, além de `repomix` e `mcp-integrations_repomix`, podendo causar confusão ou duplicação em agentes menos cuidadosos.

8. **Resquícios de WEB TEMPLATE em 3 skills compartilhadas (`frontend-design`, `accessibility-ux`, `quality-assurance`):**
   - **Observado:** Essas skills ainda citam comandos exclusivos do boilerplate (`npm run validate:accessibility`, `build:static`, `Serena MCP`, `21st-ui-explore`) sem distinguir explicitamente projetos independentes (dependendo da regra de precedência do `FRAMEWORK_INDEX.md`).

9. **Ordem de inspeção do workspace e economia no carregamento de skills:**
   - **Observado:** Na Fase 1, o subagente leu `package.json` depois de carregar 6 skills (incluindo `frontend-design`, `accessibility-ux` e `quality-assurance`, que não entraram em execução nesta etapa API-first). O `/init-project` pode orientar de forma mais rígida: **passo 1 = inspecionar workspace (`package.json`, diretórios)** e **carregar skills de UI/QA somente quando a entrega inicial incluir frontend**.

10. **Falta de infraestrutura de banco/container local:**
    - **Observado:** `docker` não está no PATH e não há instância PostgreSQL pronta sem credenciais externas. `node:sqlite` (`v24.11.1`) resolveu com excelência o PoC local, porém emite `ExperimentalWarning` e não substitui PostgreSQL/RLS em produção.
