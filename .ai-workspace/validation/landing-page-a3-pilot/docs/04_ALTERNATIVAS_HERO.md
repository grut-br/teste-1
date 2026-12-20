# 04 — EXPLORAÇÃO DE ALTERNATIVAS ESTRUTURAIS DE HERO

**Etapa:** Fase 3 do workflow `.agents/workflows/new-landing-page.md`  
**Pre-flight de Exploração:** CLI `21st` retornou `Not signed in` (`401`) e MCP `21st` desconectado -> aplicado fallback estrutural local conforme `AI_CAPABILITY_REGISTRY.md`, `frontend-design` e `design-refinement`.

---

## 1. Três Alternativas Estruturais Avaliadas

### Alternativa A — Hero Editorial Assimétrico 7/5 + Painel Técnico SVG em Ardósia
- **Composição:** Coluna esquerda (7/12) sobre fundo mineral claro `#F4F1EA` contendo sobretítulo técnico, `H1` direto sobre controle de engenharia, subtítulo de proposta de valor, CTA principal (`Solicitar diagnóstico técnico`) + CTA secundário (`Conhecer escopo PMOC e retrofit`) e micro-nota de modularidade. Coluna direita (5/12) ancorada por painel escuro `#122023` exibindo diagrama esquemático vetorial de zonas HVAC/VRF/Chiller e pontos de inspeção instrumentada.
- **Força:** Equilibra autoridade editorial B2B, clareza imediata na primeira dobra e visualização concreta do serviço técnico sem depender de fotos falsas.

### Alternativa B — Hero Full-Bleed Escuro Centralizado com Faixa de Escopo Inferior
- **Composição:** Bloco inteiro superior em ardósia escura `#122023` com texto centralizado em largura estreita (`max-width: 760px`), os dois CTAs centralizados lado a lado e uma barra horizontal dividida em 3 colunas abaixo da dobra exibindo os sistemas atendidos (HVAC, VRF, Chillers).
- **Fraqueza identificada:** Em B2B técnico sem foto hero real, o fundo escuro full-bleed centralizado tende a parecer genérico ("template SaaS escuro") e oferece menos respiro visual para leitura técnica de especificações.

### Alternativa C — Hero Split 50/50 com Formulário Embutido na Primeira Dobra
- **Composição:** Coluna esquerda com proposta de valor e lista curta de benefícios; coluna direita ocupada diretamente pelo formulário de 5 campos já na primeira dobra.
- **Fraqueza identificada:** Pressiona gestores prediais e responsáveis técnicos para preencher formulário antes mesmo de compreenderem como o diagnóstico evita parada da clínica ou justifica o valor frente a técnicos avulsos; além disso, empurra o conteúdo no mobile (`320px`/`390px`) aumentando muito a altura da dobra.

---

## 2. Matriz Comparativa (6 Critérios Obrigatórios)

| Critério | Alternativa A (Editorial 7/5 + Diagrama) | Alternativa B (Dark Centralizado) | Alternativa C (Split c/ Form na Dobra) |
|---|---|---|---|
| **Clareza da proposta de valor** | **Alta:** H1 + subtítulo escaneáveis à esquerda sem ruído visual | Média-Alta: centralização cansa leitura de parágrafo técnico | Média: divide atenção entre proposta e campos de formulário |
| **Hierarquia visual** | **Alta:** contraste claro entre texto editorial, CTA cobre e painel escuro | Média: excesso de peso escuro contínuo sem âncora visual forte | Baixa: formulário compete visualmente com o H1 e o CTA |
| **Diferenciação** | **Alta:** cara de peça editorial de engenharia térmica, foge de SaaS genérico | Baixa: remete a landing page genérica de software escuro | Média: padrão comum de captação direta de leads |
| **Conversão** | **Alta:** CTA principal + secundário visíveis acima da dobra em `320`–`1440px` | Alta no desktop, porém sem apoio visual explicando diagnóstico | Risco de rejeição precoce em ticket B2B consultivo |
| **Adequação ao público** | **Alta:** dialoga com diretores e RTs que avaliam método antes de pedir visita | Média: pouco específica para climatização predial | Média-Baixa: abordagem agressiva demais para clínicas/labs |
| **Viabilidade técnica / responsiva** | **Alta:** empilha limpo em 1 coluna (`320`/`390px`) mantendo H1 + CTA visíveis | Alta, mas exige rolagem maior para mostrar diagrama | Baixa em `320px`: 5 campos alongam excessivamente a dobra |

---

## 3. Decisão Registrada

**Alternativa Vencedora: Alternativa A — Hero Editorial Assimétrico 7/5 com Painel Técnico SVG.**  
Justificativa: entrega maior diferenciação estética, comunica a proposta instrumentada na primeira dobra sem depender de fotos de banco de imagem ou créditos Higgsfield, acomoda ambos os CTAs com folga e degrada com previsibilidade de `1440px` até `320px`.
