# Dossiê Factual da Referência — `https://fabricadelowticket.com/aulao/`

> **Método de coleta:** Playwright CLI (`^1.65.0`) + Chrome local (`channel: "chrome"`, headless) em `2026-12-20T01:20:34Z`.  
> **Nota:** O Chrome DevTools MCP falhou com `ENOENT: DevToolsActivePort` (depuração remota desativada); a inspeção foi concluída via Playwright CLI em `evidences/reference/`.  
> **HTTP Status:** `200` | **Erros de console:** `0` | **Falhas de rede:** `0`.

## 1. Métricas e Tipografia Computada

- **Desktop (`1440x900`):** `scrollHeight: 6501px`, `scrollWidth: 1440px` (sem overflow horizontal).
- **Mobile (`390x844`):** `scrollHeight: 7578px`, `scrollWidth: 390px` (sem overflow horizontal).
- **Fontes carregadas:**
  - `Anton` (`400 normal`, uppercase) — `H1` (`58px`, `lh 59.16px`, `ls 0.58px`), `H2` (`58px`, `lh 59.16px`), títulos de destaque e confirmação (`28px`).
  - `Montserrat` (`500, 600, 700, 800, 900`) — corpo (`16px`, `lh 25.6px`), `H3` das 4 etapas (`20px`, `800`), labels, badges e botões.

## 2. Paleta Computada Real

| Papel | Valor computado | Hex aproximado | Uso observado |
|---|---|---|---|
| Fundo principal | `rgb(10, 10, 10)` | `#0A0A0A` | Body e seções |
| Superfícies / cards | `rgb(12, 12, 12)`, `rgb(18, 18, 18)`, `rgb(22, 22, 22)` | `#0C0C0C` / `#121212` / `#161616` | Formulários, etapas, KPIs |
| Acento primário | `rgb(255, 85, 0)` | `#FF5500` | Barra sticky, destaque H1, CTAs, marquee inferior, timeline, glows |
| Texto principal | `rgb(255, 255, 255)` | `#FFFFFF` | Títulos e destaques |
| Texto secundário | `rgb(185, 185, 185)` | `#B9B9B9` | Parágrafos e descrições |
| Texto terciário / micro | `rgb(125, 125, 125)` / `rgb(102, 102, 102)` | `#7D7D7D` / `#666666` | Rodapé e notas |
| Texto sobre laranja | `rgb(10, 10, 10)` / `rgb(0, 0, 0)` | `#0A0A0A` | Barra superior, faixa laranja, destaque do H1 e botões CTA |
| Bordas sutis | `rgb(38, 38, 38)` / `rgb(42, 42, 42)` | `#262626` / `#2A2A2A` | Cards e contornos |

## 3. Anatomia Seção por Seção (9 Áreas)

1. **Elementos globais fixos/sticky:**
   - Barra superior sticky laranja (`36px`): indicador circular escuro + `"11 DE DEZEMBRO • AO VIVO E GRATUITO"`.
   - Barra fina fixa de progresso de scroll (`3px` no topo).
   - Canvas fixo com constelação de nós e linhas laranjas sutis + vinheta escura radial.
   - Toast flutuante superior central (ex.: `"Venda aprovada no Pix - Orderbump! / Sua comissão: R$ 12,01 / há 7m"`).
   - Botão flutuante circular de áudio (`42×42px`, canto inferior esquerdo, borda laranja).
   - Barra sticky inferior mobile (`<= 767px`): CTA `"Quero meu plano de 21 dias"`.
2. **Hero (2 colunas em desktop, pilha vertical em mobile):**
   - Coluna esquerda: badge pill contornado `"AULÃO AO VIVO E GRATUITO"`, `H1` `"O ÚLTIMO PLANO QUE VOCÊ PRECISA"` + faixa laranja `"ANTES DE COMEÇAR 2027."`, subtítulo sobre plano de 21 dias / R$ 1.000 por dia, card escuro de formulário (`Nome`, `E-mail`, `DDI` + `WhatsApp`, botão `"QUERO MEU PLANO DE 21 DIAS →"`, microcópia `"🔒 Inscrição 100% gratuita"`).
   - Coluna direita: retrato vertical (`palestra-recorte.webp`, 1000×1340) com halo radial laranja atrás.
3. **Duas faixas de texto animadas (marquees cruzados/inclinados):**
   - Faixa branca superior (`AO VIVO × 100% GRATUITO × 11 DE DEZEMBRO × PLANO DE 21 DIAS`).
   - Faixa laranja inferior (`SEU PRIMEIRO LOW TICKET × R$ 1.000 POR DIA × DO ABSOLUTO ZERO`).
4. **Seção narrativa sobre o problema:**
   - Marca d'água `"2027"` contornada em laranja translúcido no fundo.
   - `H2` `"QUANTAS VEZES VOCÊ PROMETEU QUE ESSE SERIA O SEU ANO?"`.
   - 5 blocos de texto com destaques branco/laranja (`"um plano claro de execução"`, `"11 de dezembro"`).
5. **Apresentação das 4 etapas da aula:**
   - `H2` `"O QUE SEPARA VOCÊ DA SUA PRIMEIRA OPERAÇÃO LUCRATIVA?"` + subtítulo `"Na aula, vou abrir o jogo e mostrar o processo na prática."`.
   - Timeline vertical centralizada com trilha laranja progressiva + 4 cards numerados (`1`–`4`):
     1. Encontrar oportunidades lucrativas
     2. Criar sua oferta do absoluto zero
     3. Construir sua máquina de vendas
     4. O plano de 21 dias
   - CTA laranja centralizado `"QUERO PARTICIPAR GRATUITAMENTE →"`.
6. **Apresentação do especialista (`Kauã Henrique` — conteúdo pertencente à referência):**
   - Layout 2 colunas sticky.
   - Esquerda: comparativo **ANTES / HOJE** animado (efeito scanlines na foto `ANTES` + painel `HOJE` deslizando com linha divisória brilhante laranja, pílula dinâmica `"HÁ 11 MESES R$ 80/DIA"` / `"HOJE +R$ 260 MIL"` e régua `ANTES ——— HOJE`).
   - Direita: badge `"QUEM VAI TE ENSINAR"`, `H2` `"DE R$80 POR DIA EM UMA OBRA A +R$260 MIL COM LOW TICKET EM 11 MESES."`, 3 mini-KPIs (`R$ 80 / POR DIA NA OBRA`, `+R$ 40 mil / NO 1º MÊS`, `+200 / NA COMUNIDADE`) e 5 parágrafos de narrativa.
7. **Resultados e provas sociais:**
   - `H2` `"EU JÁ PERCORRI ESSE CAMINHO. E NÃO FUI O ÚNICO."` + subtítulo.
   - Carrossel horizontal com setas `<` / `>` exibindo molduras verticais de smartphone (`~240×519px`, `border-radius: 18px`, 30 imagens `assets/com/*.jpg` na página original) com visualização ampliada (lightbox).
8. **CTA final + segundo formulário:**
   - `H2` `"O CALENDÁRIO VAI MUDAR DE QUALQUER FORMA."` + subtítulo `"A questão é: o que vai mudar na sua vida?"` + texto.
   - Caixa contornada laranja `"11 DE DEZEMBRO"` / `"ONLINE, AO VIVO E 100% GRATUITO"`.
   - Segundo card escuro de formulário (CTA `"QUERO COMEÇAR MINHA VIRADA →"` + microcópia `"Inscreva-se e receba as instruções pelo WhatsApp."`).
9. **Rodapé:**
   - `"© Kauã Henrique · Todos os direitos reservados"` (no nosso ambiente isolado, exibido junto de nota clara de que se trata de recriação demonstrativa do teste V2.2).

## 4. Defeitos Observados na Própria Referência

1. **Mobile `390px`:** botão circular flutuante de áudio (`42×42`, esquerdo) sobrepõe o label `"SEU PRIMEIRO NOME"` no fold inicial (`ref-mobile-390-fold.png`).
2. **Desktop `1440px`:** `<select>` de DDI trunca o texto em `"BR +55 · B"` por largura insuficiente (`ref-desktop-1440-fold.png`).
3. **Acessibilidade de formulários:** labels visuais sem vínculo explícito `<label for>` em todos os campos e botão de áudio sem indicação clara de estado.
4. **Contraste de microtextos:** textos cinza-escuro (`rgb(102,102,102)`) no rodapé sobre `#0A0A0A` ficam próximos ou abaixo de `4.5:1`.

## 5. Limite Ético e Demonstrativo

- Datas (`11 de dezembro`), valores (`R$ 80`, `+R$ 40 mil`, `+R$ 260 mil`, `R$ 1.000 por dia`), nome do especialista (`Kauã Henrique`) e nome da comunidade (`Fábrica de Low Ticket`) pertencem exclusivamente à página de referência analisada.
- Nossos formulários operam **100% em modo demonstrativo local** (zero POST para CRM, e-mail ou WhatsApp).
- Não fabricamos novos depoimentos ou prints bancários falsos no carrossel; utilizamos representações estruturais demonstrativas explicitamente rotuladas.
