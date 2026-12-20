# Relatório Baseline Lighthouse — Sprint T2

- **Gerado em:** 2026-12-06T05:28:39.688Z
- **Navegador:** `C:\Program Files\Google\Chrome\Application\chrome.exe`
- **Lighthouse:** `13.6.0`

> **Nota metodológica:** A Homepage (`/`) foi auditada em **build de produção (`out/`, Static Export)** com 3 execuções por perfil (mediana). Os 5 Starter Kits retornam `HTTP 404` intencional em produção (`ADR-W8-002`), portanto foram auditados em `next dev` (2 execuções por perfil) apenas como referência de composição. **INP** de campo exige interação real de usuários; `TBT` e `Max Potential FID` são proxies laboratoriais.

| Rota | Ambiente | Dispositivo | Execuções | Perf | A11y | Best | SEO | LCP | CLS | FCP | TBT | Speed Index | Max Pot. FID | JS Transf. | CSS Transf. |
|---|---|---|---:|---:|---:|---:|---:|---:|---:|---:|---:|---:|---:|---:|---:|
| `/` | Produção (`out/`) | desktop | 3 | 100 | 100 | 96 | 100 | 0.21 s | 0.000 | 205 ms | 0 ms | 205 ms | 19 ms | 133.4 KiB | 9.2 KiB |
| `/` | Produção (`out/`) | mobile | 3 | 100 | 100 | 96 | 100 | 0.76 s | 0.000 | 757 ms | 35 ms | 757 ms | 85 ms | 133.4 KiB | 9.2 KiB |
| `/starter-kits/institutional` | Dev (`next dev`) | desktop | 2 | 100 | 100 | 96 | 63 | 0.21 s | 0.000 | 212 ms | 0 ms | 213 ms | 37 ms | 815.5 KiB | 10.2 KiB |
| `/starter-kits/institutional` | Dev (`next dev`) | mobile | 2 | 100 | 100 | 96 | 63 | 0.76 s | 0.000 | 760 ms | 67 ms | 760 ms | 129 ms | 815.5 KiB | 10.2 KiB |
| `/starter-kits/landing` | Dev (`next dev`) | desktop | 2 | 100 | 100 | 96 | 63 | 0.21 s | 0.000 | 209 ms | 0 ms | 209 ms | 22 ms | 815.5 KiB | 10.2 KiB |
| `/starter-kits/landing` | Dev (`next dev`) | mobile | 2 | 100 | 100 | 96 | 63 | 0.76 s | 0.000 | 758 ms | 65 ms | 758 ms | 139 ms | 815.5 KiB | 10.2 KiB |
| `/starter-kits/clinic` | Dev (`next dev`) | desktop | 2 | 100 | 100 | 96 | 63 | 0.21 s | 0.000 | 209 ms | 0 ms | 209 ms | 28 ms | 815.5 KiB | 10.2 KiB |
| `/starter-kits/clinic` | Dev (`next dev`) | mobile | 2 | 100 | 100 | 96 | 63 | 0.76 s | 0.000 | 760 ms | 69 ms | 760 ms | 140 ms | 815.5 KiB | 10.2 KiB |
| `/starter-kits/professional` | Dev (`next dev`) | desktop | 2 | 100 | 100 | 96 | 63 | 0.21 s | 0.000 | 208 ms | 0 ms | 208 ms | 34 ms | 815.5 KiB | 10.2 KiB |
| `/starter-kits/professional` | Dev (`next dev`) | mobile | 2 | 100 | 100 | 96 | 63 | 0.76 s | 0.000 | 759 ms | 59 ms | 759 ms | 129 ms | 815.5 KiB | 10.2 KiB |
| `/starter-kits/local-business` | Dev (`next dev`) | desktop | 2 | 100 | 100 | 96 | 63 | 0.21 s | 0.000 | 209 ms | 0 ms | 217 ms | 31 ms | 815.5 KiB | 10.2 KiB |
| `/starter-kits/local-business` | Dev (`next dev`) | mobile | 2 | 100 | 100 | 96 | 63 | 0.76 s | 0.000 | 760 ms | 78 ms | 760 ms | 137 ms | 815.5 KiB | 10.2 KiB |
