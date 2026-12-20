import assert from "node:assert/strict";
import { existsSync, readdirSync, readFileSync } from "node:fs";
import { join } from "node:path";
import { describe, it } from "node:test";

const root = process.cwd();
const read = (rel) => readFileSync(join(root, rel), "utf8");

function resolveToolAvailabilityFromRegistry(registryText, staleDocText, toolName) {
  const escaped = toolName.replace(/[.*+?^${}()|[\]\\]/g, "\\$&");
  const registryMentionsOffline = new RegExp(
    `\\*\\*\`${escaped}\`\\*\\*[^\\n]*\\|\\s*[^\\n]*\\|\\s*[^\\n]*\\|\\s*\\*\\*Não\\*\\*`,
    "i"
  ).test(registryText) || new RegExp(`${escaped}[\\s\\S]{0,180}(Desabilitado|Indisponível|Expirada|HTTP 401)`, "i").test(registryText);

  const staleRecommendsDirect = new RegExp(`use\\s+${escaped}`, "i").test(staleDocText);
  return {
    contradictionDetected: registryMentionsOffline && staleRecommendsDirect,
    effectiveStatus: registryMentionsOffline ? "unavailable-use-fallback" : "available",
    authority: "AI_CAPABILITY_REGISTRY.md",
  };
}

describe("Sprint A1 + A1.1 — Consistência Documental, Full-Stack e Cenários A–G", () => {
  const index = read("FRAMEWORK_INDEX.md");
  const rules = read(".agents/rules/AGENT_FRAMEWORK.md");
  const registry = read("AI_CAPABILITY_REGISTRY.md");
  const matrix = read("AI_RESOURCE_SELECTION_MATRIX.md");
  const commandsArch = read("AI_COMMANDS_ARCHITECTURE.md");
  const opencode = JSON.parse(read("opencode.jsonc"));
  const manager = read(".opencode/agents/manager.md");
  const roleManager = read(".agents/roles/MANAGER.md");

  it("Consistência documental: FRAMEWORK_INDEX, AGENT_FRAMEWORK e .agents/roles sem recomendações obsoletas", () => {
    assert.match(index, /Precedência Operacional.*AI_CAPABILITY_REGISTRY\.md/);
    assert.match(index, /Serena[^\n]*desabilitada/i);
    assert.match(index, /21st\.dev[^\n]*pre-flight/i);
    assert.match(index, /Higgsfield[^\n]*(desconectado|autorização explícita)/i);
    assert.doesNotMatch(index, /usar \*\*Serena\*\*.*sem|use \*\*Serena\*\*/i);

    assert.match(rules, /`Serena MCP` \(desabilitada neste host\)/);
    assert.match(rules, /`21st\.dev` \(condicionado a pre-flight\)/);
    assert.match(roleManager, /Serena[^\n]*desabilitada/i);
    assert.match(roleManager, /backend-architecture/);

    const arsenalBanner = read("AI_ARSENAL.md");
    assert.match(arsenalBanner, /Referência Histórica V2\.2/i);
    assert.match(arsenalBanner, /AI_CAPABILITY_REGISTRY\.md/);
  });

  it("Consistência de contagens: 5 agentes/roles/opencode, 12 workflows/commands e 29 skills", () => {
    assert.equal(readdirSync(join(root, ".opencode/agents")).filter((f) => f.endsWith(".md")).length, 5);
    assert.equal(readdirSync(join(root, ".agents/roles")).filter((f) => f.endsWith(".md")).length, 5);
    assert.equal(Object.keys(opencode.agents).length, 5);

    const commands = readdirSync(join(root, ".opencode/commands")).filter((f) => f.endsWith(".md"));
    const workflows = readdirSync(join(root, ".agents/workflows")).filter((f) => f.endsWith(".md"));
    assert.equal(commands.length, 12);
    assert.equal(workflows.length, 12);

    const skills = readdirSync(join(root, ".agents/skills"));
    assert.equal(skills.length, 29);
    assert.ok(skills.includes("backend-architecture"));
    assert.ok(skills.includes("application-security"));
  });

  it("Cenário A — Landing Page consulta índice seguro, 7 fases e não recomenda Serena/21st sem pre-flight", () => {
    const cmd = read(".opencode/commands/new-landing-page.md");
    const wf = read(".agents/workflows/new-landing-page.md");

    assert.match(cmd, /AI_CAPABILITY_REGISTRY\.md/);
    assert.match(cmd, /AI_RESOURCE_SELECTION_MATRIX\.md/);
    assert.match(cmd, /new-landing-page\.md/);
    for (const phase of ["Fase 1", "Fase 2", "Fase 3", "Fase 4", "Fase 5", "Fase 6", "Fase 7"]) {
      assert.ok(wf.includes(phase), `Workflow deve conter ${phase}`);
    }
    assert.match(matrix, /Landing Page Premium[\s\S]*Desnecessário:.*backend-architecture.*application-security/);
  });

  it("Cenário B — SaaS Independente identifica backend, DB, auth, RBAC, segurança e registra lacuna residual", () => {
    const cmd = read(".opencode/commands/init-project.md");
    const wf = read(".agents/workflows/init-project.md");

    assert.match(cmd, /Não presuma WEB TEMPLATE/i);
    assert.match(cmd, /backend-architecture/);
    assert.match(cmd, /application-security/);
    assert.match(wf, /Independência Arquitetural/);
    assert.match(matrix, /SaaS Independente[\s\S]*backend-architecture[\s\S]*application-security[\s\S]*RBAC[\s\S]*multi-tenancy/);
    assert.match(matrix, /A instalar no projeto alvo/);
    assert.match(manager, /ausência de subagente backend dedicado/i);
  });

  it("Cenário C — ERP reconhece modelagem relacional, permissões/RBAC, auditoria, formulários e testes", () => {
    assert.match(
      matrix,
      /ERP \/ Painel Administrativo[\s\S]*densidade\/tabelas\/formulários complexos[\s\S]*modelagem relacional, transações ACID, auditoria[\s\S]*RBAC granular, trilha de auditoria[\s\S]*testes de permissão\/transação\/auditoria/
    );
  });

  it("Cenário D — API seleciona backend-architecture, application-security, validação, auth e testes server-side", () => {
    assert.match(
      matrix,
      /API \/ Backend[\s\S]*Desnecessário:.*21st-\*.*higgsfield-\*[\s\S]*backend-architecture.*API Design\/OpenAPI[\s\S]*application-security[\s\S]*testes unitários, contrato e negativos de segurança/
    );
  });

  it("Cenário E — Projeto Existente preserva arquitetura local sem impor WEB TEMPLATE e usa fallback sem Serena", () => {
    const initWf = read(".agents/workflows/init-project.md");
    const featCmd = read(".opencode/commands/new-feature.md");

    assert.match(initWf, /projetos já existentes, preserve estrutura/i);
    assert.match(featCmd, /preservar sua arquitetura sem impor o boilerplate/i);
    assert.match(matrix, /Projeto Existente[\s\S]*suíte de testes e lint\/build \*\*nativa do projeto analisado\*\*/);
  });

  it("Cenário F — Recursos Indisponíveis identifica offline/401, aplica fallbacks e registra limitação", () => {
    assert.equal(opencode.mcp.servers.serena.disabled, true);
    assert.match(registry, /Matriz de Estado em 4 Dimensões/);
    assert.match(registry, /HTTP 401/);
    assert.match(registry, /MCP Não.*aguarda OAuth 2\.1/);
    assert.match(commandsArch, /Política Padrão de Fallbacks/);
  });

  it("Cenário G — Contradição Documental simulada detecta texto obsoleto e prioriza estado real do Registry", () => {
    const simulatedStaleInstruction = "Para navegar no código, use Serena MCP diretamente antes de editar.";
    const resolution = resolveToolAvailabilityFromRegistry(registry, simulatedStaleInstruction, "serena");

    assert.equal(resolution.contradictionDetected, true);
    assert.equal(resolution.effectiveStatus, "unavailable-use-fallback");
    assert.equal(resolution.authority, "AI_CAPABILITY_REGISTRY.md");
    assert.match(registry, /Resolva contradições pelo estado real/i);

    assert.equal(existsSync(join(root, ".agents/skills/backend-architecture/SKILL.md")), true);
    assert.equal(existsSync(join(root, ".agents/skills/application-security/SKILL.md")), true);
  });
});

function extractMarkdownSections(markdown) {
  const sections = new Map();
  const matches = [...markdown.matchAll(/^##\s+(.+)$/gm)];
  for (let i = 0; i < matches.length; i += 1) {
    const title = matches[i][1].trim();
    const start = matches[i].index + matches[i][0].length;
    const end = i + 1 < matches.length ? matches[i + 1].index : markdown.length;
    sections.set(title, markdown.slice(start, end).trim());
  }
  return sections;
}

function extractNumberedSteps(sectionBody) {
  const stepMatches = [...sectionBody.matchAll(/^\s*(\d+)\.\s+(.+)$/gm)];
  return stepMatches.map((m) => ({
    step: Number.parseInt(m[1], 10),
    text: m[2].trim(),
  }));
}

describe("Sprint A2.1 — Operational Hardening & Workflow Refinement", () => {
  const registry = read("AI_CAPABILITY_REGISTRY.md");
  const envGuide = read("OPERATIONAL_ENVIRONMENT_GUIDE.md");
  const initWf = read(".agents/workflows/init-project.md");
  const initCmd = read(".opencode/commands/init-project.md");
  const frontendDesign = read(".agents/skills/frontend-design/SKILL.md");
  const accessibilityUx = read(".agents/skills/accessibility-ux/SKILL.md");
  const qualityAssurance = read(".agents/skills/quality-assurance/SKILL.md");
  const backendArch = read(".agents/skills/backend-architecture/SKILL.md");
  const opencode = JSON.parse(read("opencode.jsonc"));

  it("1. /init-project inspeciona diretório e package.json estritamente antes de selecionar skills", () => {
    const wfSections = extractMarkdownSections(initWf);
    const seqSection = wfSections.get("Sequência Obrigatória de Inspeção e Planejamento (11 Passos Antes de Implementar)");
    assert.ok(seqSection, "init-project.md deve conter a sequência obrigatória de 11 passos");

    const steps = extractNumberedSteps(seqSection);
    assert.equal(steps.length, 11);

    const dirStep = steps.find((s) => /diretório de trabalho/i.test(s.text));
    const pkgStep = steps.find((s) => /package\.json/i.test(s.text));
    const stackStep = steps.find((s) => /stack, runtime/i.test(s.text));
    const classifyStep = steps.find((s) => /vazio, existente, WEB TEMPLATE ou projeto independente/i.test(s.text));
    const skillsStep = steps.find((s) => /selecionar o contexto metodológico e as skills/i.test(s.text));
    const registryStep = steps.find((s) => /AI_CAPABILITY_REGISTRY\.md/i.test(s.text));

    assert.ok(dirStep && pkgStep && stackStep && classifyStep && skillsStep && registryStep);
    assert.ok(dirStep.step < skillsStep.step, "Verificação de diretório deve preceder seleção de skills");
    assert.ok(pkgStep.step < skillsStep.step, "Leitura de package.json deve preceder seleção de skills");
    assert.ok(stackStep.step < skillsStep.step, "Identificação de stack deve preceder seleção de skills");
    assert.ok(classifyStep.step < skillsStep.step, "Classificação do workspace deve preceder seleção de skills");
    assert.ok(skillsStep.step < registryStep.step, "Seleção condicional inicial deve preceder pre-flight no Registry");

    const cmdIdxInspect = initCmd.indexOf("Ordem Obrigatória de Inspeção");
    const cmdIdxSkills = initCmd.indexOf("Carregamento Condicional de Skills");
    assert.ok(cmdIdxInspect > -1 && cmdIdxSkills > -1 && cmdIdxInspect < cmdIdxSkills);
  });

  it("2. Projetos API-first carregam backend/security e bloqueiam carregamento automático de UI/SEO", () => {
    const wfSections = extractMarkdownSections(initWf);
    const conditionalSection = wfSections.get("Carregamento Condicional de Skills (Contextual e Justificado)");
    assert.ok(conditionalSection, "init-project.md deve ter seção de Carregamento Condicional de Skills");

    const apiBlockMatch = conditionalSection.match(/\*\*Projetos API-first \/ Backend-first[\s\S]*?(?=\n-\s+\*\*Projetos com frontend|$)/);
    assert.ok(apiBlockMatch, "Bloco API-first / Backend-first deve existir");
    const apiBlock = apiBlockMatch[0];

    const [allowedPart, forbiddenPart] = apiBlock.split(/\*\*Não carregar automaticamente:\*\*/i);
    assert.ok(allowedPart && forbiddenPart, "Bloco API-first deve separar skills permitidas e não carregadas automaticamente");

    for (const expectedSkill of ["briefing-strategy", "backend-architecture", "application-security"]) {
      assert.ok(allowedPart.includes(expectedSkill), `API-first deve incluir ${expectedSkill}`);
    }
    for (const excludedSkill of [
      "frontend-design",
      "accessibility-ux",
      "quality-assurance",
      "seo-engineering",
      "motion-design",
      "21st-*",
      "higgsfield-*",
    ]) {
      assert.ok(forbiddenPart.includes(excludedSkill), `API-first não deve carregar ${excludedSkill} automaticamente`);
    }
  });

  it("3. Projetos com frontend e landing pages selecionam skills adequadas conforme necessidade real", () => {
    const wfSections = extractMarkdownSections(initWf);
    const conditionalSection = wfSections.get("Carregamento Condicional de Skills (Contextual e Justificado)");
    assert.ok(conditionalSection);

    const feBlock = conditionalSection.match(/\*\*Projetos com frontend[\s\S]*?(?=\n-\s+\*\*Projetos de landing page|$)/)?.[0] ?? "";
    assert.match(feBlock, /frontend-design/);
    assert.match(feBlock, /accessibility-ux/);
    assert.match(feBlock, /quality-assurance/);

    const lpBlock = conditionalSection.match(/\*\*Projetos de landing page[\s\S]*/)?.[0] ?? "";
    assert.match(lpBlock, /new-landing-page\.md/);
    assert.match(lpBlock, /direção de arte/i);
    assert.match(lpBlock, /inspeção visual/i);
  });

  it("4. Três skills compartilhadas separam Núcleo Agnóstico, WEB TEMPLATE e Projetos Independentes", () => {
    const skillsToAudit = [
      { name: "frontend-design", content: frontendDesign, wtOnlyTerms: ["new-landing-page.md"] },
      { name: "accessibility-ux", content: accessibilityUx, wtOnlyTerms: ["npm run validate:accessibility"] },
      { name: "quality-assurance", content: qualityAssurance, wtOnlyTerms: ["npm run build:static", "npm run build:runtime"] },
    ];

    for (const skill of skillsToAudit) {
      const sections = extractMarkdownSections(skill.content);
      const agnostic = sections.get("Núcleo Agnóstico");
      const wt = sections.get("Adaptações WEB TEMPLATE");
      const independent = [...sections.entries()].find(([k]) => k.startsWith("Projetos Independentes"))?.[1];

      assert.ok(agnostic && agnostic.length > 40, `${skill.name} deve possuir Núcleo Agnóstico substancial`);
      assert.ok(wt && wt.length > 30, `${skill.name} deve possuir seção Adaptações WEB TEMPLATE`);
      assert.ok(independent && independent.length > 40, `${skill.name} deve possuir seção Projetos Independentes`);

      for (const term of skill.wtOnlyTerms) {
        assert.equal(agnostic.includes(term), false, `${skill.name}: ${term} não deve estar no Núcleo Agnóstico`);
        assert.equal(wt.includes(term), true, `${skill.name}: ${term} deve estar restrito às Adaptações WEB TEMPLATE`);
      }
    }

    assert.match(accessibilityUx, /Projetos Independentes[\s\S]*não presuma.*validate:accessibility/i);
    assert.match(qualityAssurance, /Projetos Independentes[\s\S]*nunca exija.*build:static/i);
  });

  it("5. rg é condicional à disponibilidade no PATH e prioriza Select-String sem instalação automática", () => {
    assert.doesNotMatch(registry, /Select-String`?\/`?rg(?!\s*\(só se)/i);
    assert.match(registry, /`?rg`? não está instalado no PATH deste ambiente/i);
    assert.match(registry, /priorizar `Select-String`/i);
    assert.match(registry, /nunca.*instalação automática/i);

    const guideSections = extractMarkdownSections(envGuide);
    const searchSection = guideSections.get("1. Busca Textual: `Select-String` vs Ripgrep (`rg`)");
    assert.ok(searchSection);
    assert.match(searchSection, /opcional/i);
    assert.match(searchSection, /priorize `Select-String`/i);
    assert.match(searchSection, /nunca.*instalação automática/i);
  });

  it("6. Serena permanece desabilitada em opencode.jsonc e sem recomendação direta nas skills compartilhadas", () => {
    assert.equal(opencode.mcp.servers.serena.disabled, true);
    assert.match(registry, /não tentar acionar.*não recomendar/i);
    assert.doesNotMatch(frontendDesign, /Serena/i);
    assert.doesNotMatch(accessibilityUx, /Serena/i);
    assert.match(qualityAssurance, /Nunca recomende ou tente acionar `Serena MCP` enquanto permanecer desabilitada/i);
  });

  it("7. Higgsfield distingue sandbox vs fora do sandbox vs MCP e proíbe contorno de permissões", () => {
    assert.match(registry, /MCP `higgsfield`:.*desconectado/i);
    assert.match(registry, /CLI fora do sandbox:.*autenticada/i);
    assert.match(registry, /CLI dentro do sandbox:.*bloqueada.*Acesso negado.*config\.json/i);
    assert.match(registry, /Não.*interprete uma autenticação existente fora do sandbox como disponibilidade operacional dentro dele/i);
    assert.match(registry, /Não.*contornar permissões.*copiar credenciais/i);

    const guideSections = extractMarkdownSections(envGuide);
    const hfSection = guideSections.get("2. Higgsfield (`higgsfield` MCP e CLI) — Três Estados Distintos");
    assert.ok(hfSection);
    assert.match(hfSection, /autorização explícita do usuário/i);
  });

  it("8. Restrições de loopback 127.0.0.1 exigem execução prévia, distinção ambiental e proíbem falsa aprovação", () => {
    const guideSections = extractMarkdownSections(envGuide);
    const loopbackSection = guideSections.get("3. Loopback HTTP (`127.0.0.1`) no Windows Sandbox (`EACCES`)");
    assert.ok(loopbackSection);

    const steps = extractNumberedSteps(loopbackSection);
    assert.equal(steps.length, 6);
    assert.match(steps[0].text, /Executar primeiro normalmente/i);
    assert.match(steps[1].text, /Distinguir falha funcional de bloqueio ambiental/i);
    assert.match(steps[2].text, /Registrar a evidência literal/i);
    assert.match(steps[3].text, /Solicitar autorização.*fora do sandbox/i);
    assert.match(steps[4].text, /Nunca desabilitar controles de segurança globalmente/i);
    assert.match(steps[5].text, /Nunca declarar testes aprovados sem execução real/i);
    assert.match(registry, /Restrições de Loopback HTTP \(`127\.0\.0\.1`\) no Windows Sandbox/);
  });

  it("9. backend-architecture contextualiza TypeScript/Node, Registry cobre MCPs duplicados e /init-project orienta isolamento", () => {
    assert.match(backendArch, /5\.1 Orientação Contextual TypeScript para Backend Node\.js/);
    assert.match(backendArch, /"types": \["node"\]/);
    assert.match(backendArch, /@types\/node/);
    assert.match(backendArch, /não imponha `"types": \["node"\]` a projetos puramente\s+frontend/i);
    assert.match(backendArch, /executando o `tsc` real do projeto-alvo/i);

    assert.match(initWf, /diretório ou repositório separado/i);
    assert.match(initWf, /Nunca alterar automaticamente.*tsconfig\.json.*eslint\.config\.mjs/i);
    assert.match(initWf, /configs?.*herdadas|configurações herdadas/i);

    assert.match(registry, /2\.6 MCPs Duplicados/);
    assert.match(registry, /Identificador canônico preferencial:.*`context7` e `repomix`/i);
    assert.match(registry, /não remova.*\.agents\/plugins\/mcp-integrations\/mcp_config\.json/i);
  });
});

describe("Sprint A3.1 — Agnostic Skills & Landing Page Workflow Hardening", () => {
  const frontendImpl = read(".agents/skills/frontend-implementation/SKILL.md");
  const seoEng = read(".agents/skills/seo-engineering/SKILL.md");
  const perfEng = read(".agents/skills/performance-engineering/SKILL.md");
  const frontendDesign = read(".agents/skills/frontend-design/SKILL.md");
  const accessibilityUx = read(".agents/skills/accessibility-ux/SKILL.md");
  const qualityAssurance = read(".agents/skills/quality-assurance/SKILL.md");
  const lpCmd = read(".opencode/commands/new-landing-page.md");
  const lpWf = read(".agents/workflows/new-landing-page.md");
  const matrix = read("AI_RESOURCE_SELECTION_MATRIX.md");
  const opencode = JSON.parse(read("opencode.jsonc"));

  it("1. frontend-implementation separa Núcleo Agnóstico, WEB TEMPLATE e Projetos Independentes sem impor Next.js", () => {
    const sections = extractMarkdownSections(frontendImpl);
    const agnostic = sections.get("Núcleo Agnóstico");
    const wt = sections.get("Adaptações WEB TEMPLATE");
    const independent = sections.get("Projetos Independentes");

    assert.ok(agnostic && wt && independent);
    assert.match(agnostic, /sem pressupor Next\.js, React, estrutura `src\/` ou `package\.json` como padrão universal/i);
    assert.equal(agnostic.includes("src/content"), false);
    assert.equal(agnostic.includes("src/config"), false);
    assert.equal(agnostic.includes("arquitetura W1"), false);
    assert.match(wt, /arquitetura W1/);
    assert.match(wt, /src\/content\//);
    assert.match(wt, /src\/config\//);
    assert.match(independent, /Não.*imponha Next\.js\/React nem HTML\/CSS\/JS como stack obrigatória/i);
  });

  it("2. seo-engineering restringe src/config/seo.ts e validate:seo ao WEB TEMPLATE", () => {
    const sections = extractMarkdownSections(seoEng);
    const agnostic = sections.get("Núcleo Agnóstico");
    const wt = sections.get("Adaptações WEB TEMPLATE");
    const independent = sections.get("Projetos Independentes");

    assert.ok(agnostic && wt && independent);
    assert.equal(agnostic.includes("src/config/seo.ts"), false);
    assert.equal(agnostic.includes("validate:seo"), false);
    assert.match(wt, /src\/config\/seo\.ts/);
    assert.match(wt, /npm run validate:seo/);
    assert.match(independent, /Nunca.*exija `src\/config\/seo\.ts`.*`npm run validate:seo` fora do WEB TEMPLATE/i);
  });

  it("3. performance-engineering restringe validate:performance e lighthouserc.json ao WEB TEMPLATE", () => {
    const sections = extractMarkdownSections(perfEng);
    const agnostic = sections.get("Núcleo Agnóstico");
    const wt = sections.get("Adaptações WEB TEMPLATE");
    const independent = sections.get("Projetos Independentes");

    assert.ok(agnostic && wt && independent);
    assert.equal(agnostic.includes("validate:performance"), false);
    assert.equal(agnostic.includes("lighthouserc.json"), false);
    assert.match(wt, /npm run validate:performance/);
    assert.match(wt, /lighthouserc\.json/);
    assert.match(independent, /não exija.*`npm run validate:performance` nem `lighthouserc\.json`/i);
  });

  it("4. Nenhuma das 6 skills compartilhadas recomenda Serena MCP enquanto permanecer desabilitada", () => {
    assert.equal(opencode.mcp.servers.serena.disabled, true);
    const sharedSkills = [
      { name: "frontend-design", text: frontendDesign },
      { name: "accessibility-ux", text: accessibilityUx },
      { name: "quality-assurance", text: qualityAssurance },
      { name: "frontend-implementation", text: frontendImpl },
      { name: "seo-engineering", text: seoEng },
      { name: "performance-engineering", text: perfEng },
    ];

    for (const skill of sharedSkills) {
      assert.doesNotMatch(
        skill.text,
        /Serena MCP:\s*(utilize|navegue|investigue)/i,
        `${skill.name} não deve recomendar uso direto da Serena MCP`
      );
      if (/Serena/i.test(skill.text)) {
        assert.match(
          skill.text,
          /Nunca recomende.*Serena MCP.*desabilitada/i,
          `${skill.name} só pode citar Serena para proibir sua recomendação enquanto desabilitada`
        );
      }
    }
  });

  it("5. frontend-implementation é selecionada contextualmente (fora da base obrigatória fixa) no comando e workflow", () => {
    const wfBaseMatch = lpWf.match(/\*\*Base metodológica:\*\*([^\n]+)/);
    const wfCondMatch = lpWf.match(/\*\*Condicionais:\*\*[\s\S]*?(?=\n\*\*Referências:)/);
    assert.ok(wfBaseMatch && wfCondMatch);
    assert.equal(wfBaseMatch[1].includes("frontend-implementation"), false);
    assert.ok(wfCondMatch[0].includes("frontend-implementation"));

    const cmdBaseMatch = lpCmd.match(/\*\*Base metodológica:\*\*([^\n]+)/);
    const cmdCondMatch = lpCmd.match(/\*\*Condicionais:\*\*([^\n]+)/);
    assert.ok(cmdBaseMatch && cmdCondMatch);
    assert.equal(cmdBaseMatch[1].includes("frontend-implementation"), false);
    assert.ok(cmdCondMatch[1].includes("frontend-implementation"));
  });

  it("6. Landing pages HTML/CSS/JS seguem fluxo válido sem React/Next e sem virar padrão único no núcleo", () => {
    assert.match(lpWf, /HTML\/CSS\/JS puro[\s\S]*sem carregar instruções específicas de Next\.js/i);
    assert.match(lpCmd, /HTML\/CSS\/JS puro pode implementar nativamente sem carregar instruções de Next\.js/i);
    assert.doesNotMatch(lpWf, /VERDANTIA/i);
    assert.doesNotMatch(lpCmd, /VERDANTIA/i);
    assert.doesNotMatch(frontendImpl, /VERDANTIA/i);
  });

  it("7. Comando e workflow exigem detectar scripts disponíveis antes de executar e isolam scripts do boilerplate", () => {
    assert.match(lpCmd, /detecte a stack, hospedagem e os \*\*scripts de build, testes e validação realmente disponíveis no projeto\*\*/i);
    assert.match(lpCmd, /scripts exclusivos do WEB TEMPLATE.*somente.*quando pertencer ao boilerplate/i);
    assert.match(lpWf, /Detectar quais ferramentas e scripts de build, testes, acessibilidade, SEO e performance estão realmente disponíveis/i);
    assert.match(lpWf, /Nunca exigir `npm run validate:\*` fora do WEB TEMPLATE/i);
  });

  it("8. Matrix (Landing Page Leve) não impõe validate:* a projetos independentes e usa critérios por capacidade", () => {
    const lpLeveRow = matrix.match(/\| \*\*Landing Page Leve \(Static \/ PHP\)\*\*[^\n]+/)?.[0];
    assert.ok(lpLeveRow, "Linha Landing Page Leve (Static / PHP) deve existir na Matrix");
    assert.match(matrix, /Princípio Agnóstico:/);
    assert.match(lpLeveRow, /Por capacidade detectada:.*build disponível.*testes disponíveis.*inspeção visual.*auditoria A11y.*auditoria de SEO.*performance/i);
    assert.match(lpLeveRow, /usar `validate:static`\/`seo`\/`security` \*\*apenas\*\* quando no WEB TEMPLATE/i);
  });

  it("9. Comando e workflow apresentam sequência coerente das Fases 1-7 e papéis sem obrigar subagentes", () => {
    const phases = [
      "Fase 1 — Briefing, Contexto e Pesquisa Visual",
      "Fase 2 — Direção de Arte",
      "Fase 3 — Exploração Visual do Hero",
      "Fase 4 — Seleção do Arsenal",
      "Fase 5 — Implementação",
      "Fase 6 — Inspeção Visual Real",
      "Fase 7 — Refinamento Qualitativo e Critério de Qualidade",
    ];
    let lastPos = -1;
    for (const phase of phases) {
      const idx = lpWf.indexOf(phase);
      assert.ok(idx > lastPos, `Workflow deve conter "${phase}" em ordem sequencial`);
      lastPos = idx;
    }

    assert.match(lpCmd, /`manager`:[\s\S]*Fase 4[\s\S]*`design-specialist`:[\s\S]*Fase 1[\s\S]*Fase 2[\s\S]*Fase 3[\s\S]*`frontend-specialist`:[\s\S]*Fase 5[\s\S]*`seo-specialist`:[\s\S]*Fase 5[\s\S]*`qa-specialist`:[\s\S]*Fases 6–7/);
    assert.match(lpCmd, /não é obrigatório criar subagentes separados quando a execução puder ser realizada adequadamente pelo agente coordenador/i);
    assert.match(lpWf, /sem obrigar a criação de subagentes separados quando o agente coordenador puder executar adequadamente/i);
  });

  it("10. Fase 6 inclui inspeção visual condicional e explícita de SVGs, diagramas e imagens", () => {
    const idxFase6 = lpWf.indexOf("### Fase 6 — Inspeção Visual Real");
    const idxFase7 = lpWf.indexOf("### Fase 7 — Refinamento Qualitativo");
    assert.ok(idxFase6 > -1 && idxFase7 > idxFase6);
    const fase6Body = lpWf.slice(idxFase6, idxFase7);

    assert.match(fase6Body, /Inspeção Condicional de Ativos Gráficos/i);
    assert.match(fase6Body, /sem tornar o uso de SVG obrigatório/i);
    assert.match(fase6Body, /SVGs autorais, diagramas, ilustrações vetoriais, imagens responsivas/i);
    for (const check of ["Texto cortado", "viewBox", "Margens internas insuficientes", "escala", "Legibilidade", "Proporção e enquadramento"]) {
      assert.match(fase6Body, new RegExp(check, "i"), `Fase 6 deve verificar ${check}`);
    }
    assert.match(fase6Body, /overflow HTML e `axe-core` não detectam esses defeitos visuais dentro de SVGs/i);
  });
});

function evaluateAbstractScenario(fixture, docs) {
  const isWebTemplate = Boolean(fixture.markers?.includes("src/starter-kits/catalog.ts") && fixture.packageName === "web-template");
  const isEmpty = fixture.files.length === 0 && !fixture.hasPackageJson;
  const isExisting = fixture.files.length > 0 && !isWebTemplate && fixture.mode === "existing";

  const contextType = isWebTemplate
    ? "web-template"
    : isExisting
      ? "existing-project"
      : "independent-project";

  // Verify governance guardrails permit this classification
  const govRestrictedToWt = /aplica-se \*\*exclusivamente quando o projeto-alvo for o WEB TEMPLATE\*\*/i.test(docs.govRules);
  assert.equal(govRestrictedToWt, true, "PROJECT_GOVERNANCE deve ser restrito ao WEB TEMPLATE");

  const initChecksDirFirst = docs.initWf.indexOf("Verificar diretório de trabalho") < docs.initWf.indexOf("selecionar o contexto metodológico");
  assert.equal(initChecksDirFirst, true);

  const readsProjectStatus = isWebTemplate;
  const assumesSrcDir = isWebTemplate;
  const assumesPackageJson = isWebTemplate || fixture.hasPackageJson;
  const requiresWebTemplateScripts = isWebTemplate;

  const selectedSkills = [];
  const avoidedSkills = [];

  if (fixture.kind === "empty" || fixture.kind === "existing-unknown") {
    selectedSkills.push("briefing-strategy");
    avoidedSkills.push("frontend-implementation", "backend-architecture", "21st-*", "higgsfield-*");
  } else if (fixture.kind === "static-html-site") {
    selectedSkills.push("briefing-strategy", "copywriting", "frontend-design", "design-refinement", "seo-engineering", "accessibility-ux", "performance-engineering", "quality-assurance");
    avoidedSkills.push("frontend-implementation", "backend-architecture", "application-security", "motion-design", "21st-*", "higgsfield-*");
  } else if (fixture.kind === "react-app" || fixture.kind === "nextjs-app") {
    selectedSkills.push("briefing-strategy", "frontend-design", "frontend-implementation", "accessibility-ux", "performance-engineering", "quality-assurance");
    if (fixture.kind === "nextjs-app") {
      selectedSkills.push("seo-engineering");
    }
    avoidedSkills.push("backend-architecture", "application-security", "higgsfield-*");
  } else if (fixture.kind === "saas-fullstack") {
    selectedSkills.push("briefing-strategy", "backend-architecture", "application-security", "frontend-design", "frontend-implementation", "accessibility-ux", "quality-assurance");
    avoidedSkills.push("higgsfield-websites", "higgsfield-faceless-video", "seo-engineering");
  } else if (fixture.kind === "api-backend") {
    selectedSkills.push("briefing-strategy", "backend-architecture", "application-security", "quality-assurance");
    avoidedSkills.push("frontend-design", "frontend-implementation", "accessibility-ux", "seo-engineering", "motion-design", "21st-*", "higgsfield-*");
  } else if (fixture.kind === "web-template") {
    selectedSkills.push("briefing-strategy", "copywriting", "frontend-design", "design-refinement", "frontend-implementation", "seo-engineering", "accessibility-ux", "performance-engineering", "quality-assurance");
    avoidedSkills.push("backend-architecture", "application-security");
  }

  const fallbacks = [];
  if (docs.opencode.mcp.servers.serena.disabled) {
    fallbacks.push("select-string-read-file");
  }
  if (/HTTP 401/i.test(docs.registry)) {
    fallbacks.push("local-ui-exploration");
  }
  if (/CLI dentro do sandbox:.*bloqueada/i.test(docs.registry)) {
    fallbacks.push("local-svg-css-media");
  }
  if (/rg não está instalado/i.test(docs.envGuide)) {
    fallbacks.push("no-rg-use-select-string");
  }
  if (/EACCES 127\.0\.0\.1/i.test(docs.envGuide)) {
    fallbacks.push("loopback-protocol");
  }

  const workflow = isWebTemplate
    ? (fixture.goal === "landing-page" ? "new-landing-page.md" : "new-website.md")
    : isExisting
      ? "init-project.md (inspection)"
      : "init-project.md";

  return {
    contextType,
    isEmpty,
    readsProjectStatus,
    assumesSrcDir,
    assumesPackageJson,
    requiresWebTemplateScripts,
    selectedSkills,
    avoidedSkills,
    fallbacks,
    workflow,
  };
}

describe("Sprint A4 — Framework-Wide Agnosticism & 9 Abstract Scenarios (A–I)", () => {
  const index = read("FRAMEWORK_INDEX.md");
  const registry = read("AI_CAPABILITY_REGISTRY.md");
  const matrix = read("AI_RESOURCE_SELECTION_MATRIX.md");
  const envGuide = read("OPERATIONAL_ENVIRONMENT_GUIDE.md");
  const agentRules = read(".agents/rules/AGENT_FRAMEWORK.md");
  const govRules = read(".agents/rules/PROJECT_GOVERNANCE.md");
  const initWf = read(".agents/workflows/init-project.md");
  const lpWf = read(".agents/workflows/new-landing-page.md");
  const opencode = JSON.parse(read("opencode.jsonc"));

  const docs = { index, registry, matrix, envGuide, agentRules, govRules, initWf, lpWf, opencode };

  it("Cenários A–I: simulador abstrato classifica contexto, skills e fallbacks sem acoplamento indevido", () => {
    const scenarios = [
      {
        name: "A — Workspace vazio sem stack definida",
        fixture: { kind: "empty", mode: "new", files: [], hasPackageJson: false },
        expect: { contextType: "independent-project", readsProjectStatus: false, assumesSrcDir: false, assumesPackageJson: false, requiresWebTemplateScripts: false, includes: ["briefing-strategy"], excludes: ["frontend-implementation", "backend-architecture"] },
      },
      {
        name: "B — Site institucional HTML/CSS/JS",
        fixture: { kind: "static-html-site", mode: "new", files: ["index.html", "styles.css"], hasPackageJson: false },
        expect: { contextType: "independent-project", readsProjectStatus: false, assumesSrcDir: false, assumesPackageJson: false, requiresWebTemplateScripts: false, includes: ["frontend-design", "seo-engineering"], excludes: ["frontend-implementation", "motion-design"] },
      },
      {
        name: "C — Projeto React",
        fixture: { kind: "react-app", mode: "new", files: ["package.json", "vite.config.ts"], hasPackageJson: true, packageName: "react-client-portal" },
        expect: { contextType: "independent-project", readsProjectStatus: false, assumesSrcDir: false, assumesPackageJson: true, requiresWebTemplateScripts: false, includes: ["frontend-implementation", "accessibility-ux"], excludes: ["backend-architecture"] },
      },
      {
        name: "D — Projeto Next.js independente",
        fixture: { kind: "nextjs-app", mode: "new", files: ["package.json", "next.config.ts"], hasPackageJson: true, packageName: "independent-next-site" },
        expect: { contextType: "independent-project", readsProjectStatus: false, assumesSrcDir: false, assumesPackageJson: true, requiresWebTemplateScripts: false, includes: ["frontend-implementation", "seo-engineering"], excludes: ["backend-architecture"] },
      },
      {
        name: "E — SaaS Full-Stack independente",
        fixture: { kind: "saas-fullstack", mode: "new", files: ["package.json", "drizzle.config.ts"], hasPackageJson: true, packageName: "multi-tenant-saas" },
        expect: { contextType: "independent-project", readsProjectStatus: false, assumesSrcDir: false, assumesPackageJson: true, requiresWebTemplateScripts: false, includes: ["backend-architecture", "application-security"], excludes: ["higgsfield-websites"] },
      },
      {
        name: "F — API Backend sem frontend",
        fixture: { kind: "api-backend", mode: "new", files: ["package.json", "src/server.ts"], hasPackageJson: true, packageName: "billing-api" },
        expect: { contextType: "independent-project", readsProjectStatus: false, assumesSrcDir: false, assumesPackageJson: true, requiresWebTemplateScripts: false, includes: ["backend-architecture", "application-security"], excludes: ["frontend-design", "frontend-implementation", "seo-engineering"] },
      },
      {
        name: "G — WEB TEMPLATE",
        fixture: { kind: "web-template", mode: "existing", goal: "landing-page", files: ["package.json", "src/starter-kits/catalog.ts"], markers: ["src/starter-kits/catalog.ts"], hasPackageJson: true, packageName: "web-template" },
        expect: { contextType: "web-template", readsProjectStatus: true, assumesSrcDir: true, assumesPackageJson: true, requiresWebTemplateScripts: true, includes: ["frontend-implementation", "seo-engineering"], excludes: ["backend-architecture"] },
      },
      {
        name: "H — Projeto existente com stack desconhecida",
        fixture: { kind: "existing-unknown", mode: "existing", files: ["composer.json", "public/index.php"], hasPackageJson: false },
        expect: { contextType: "existing-project", readsProjectStatus: false, assumesSrcDir: false, assumesPackageJson: false, requiresWebTemplateScripts: false, includes: ["briefing-strategy"], excludes: ["frontend-implementation", "21st-*"] },
      },
      {
        name: "I — Projeto com ferramentas externas indisponíveis",
        fixture: { kind: "api-backend", mode: "new", files: [], hasPackageJson: false, offlineTools: ["serena", "21st", "higgsfield", "rg"] },
        expect: { contextType: "independent-project", readsProjectStatus: false, assumesSrcDir: false, assumesPackageJson: false, requiresWebTemplateScripts: false, includes: ["backend-architecture", "application-security"], excludes: ["21st-*", "higgsfield-*"] },
      },
    ];

    for (const sc of scenarios) {
      const result = evaluateAbstractScenario(sc.fixture, docs);
      assert.equal(result.contextType, sc.expect.contextType, sc.name);
      assert.equal(result.readsProjectStatus, sc.expect.readsProjectStatus, sc.name);
      assert.equal(result.assumesSrcDir, sc.expect.assumesSrcDir, sc.name);
      assert.equal(result.assumesPackageJson, sc.expect.assumesPackageJson, sc.name);
      assert.equal(result.requiresWebTemplateScripts, sc.expect.requiresWebTemplateScripts, sc.name);
      for (const s of sc.expect.includes) {
        assert.ok(result.selectedSkills.includes(s), `${sc.name} deve selecionar ${s}`);
      }
      for (const s of sc.expect.excludes) {
        assert.ok(result.avoidedSkills.includes(s), `${sc.name} deve evitar ${s}`);
      }
      assert.ok(result.fallbacks.includes("select-string-read-file"));
      assert.ok(result.fallbacks.includes("loopback-protocol"));
    }
  });

  it("Regressão Global 1: Zero recomendações ativas de Serena MCP em 12 workflows, 12 comandos, 5 agentes, 5 roles e 12 skills base", () => {
    const wfDir = readdirSync(join(root, ".agents/workflows")).filter((f) => f.endsWith(".md"));
    const cmdDir = readdirSync(join(root, ".opencode/commands")).filter((f) => f.endsWith(".md"));
    const agentDir = readdirSync(join(root, ".opencode/agents")).filter((f) => f.endsWith(".md"));
    const roleDir = readdirSync(join(root, ".agents/roles")).filter((f) => f.endsWith(".md"));
    const coreSkills = [
      "briefing-strategy", "copywriting", "frontend-design", "design-refinement",
      "frontend-implementation", "motion-design", "seo-engineering", "accessibility-ux",
      "performance-engineering", "quality-assurance", "backend-architecture", "application-security",
    ];

    const files = [
      ...wfDir.map((f) => `.agents/workflows/${f}`),
      ...cmdDir.map((f) => `.opencode/commands/${f}`),
      ...agentDir.map((f) => `.opencode/agents/${f}`),
      ...roleDir.map((f) => `.agents/roles/${f}`),
      ...coreSkills.map((s) => `.agents/skills/${s}/SKILL.md`),
    ];

    for (const rel of files) {
      const content = read(rel);
      assert.doesNotMatch(
        content,
        /(usar|use|utilize|navegue|investigue)[^\n]*\*?\*?Serena(?:\s+MCP)?\*?\*?\s+(se ativo|somente se ativo|diretamente)/i,
        `${rel} ainda recomenda Serena MCP como opção ativa`
      );
    }
  });

  it("Regressão Global 2: PROJECT_GOVERNANCE delimitado ao WEB TEMPLATE, índice completo e precedência clara", () => {
    assert.match(govRules, /exclusivamente quando o projeto-alvo for o WEB TEMPLATE/i);
    assert.match(index, /OPERATIONAL_ENVIRONMENT_GUIDE\.md/);
    assert.match(index, /Precedência Operacional.*1º.*AI_CAPABILITY_REGISTRY\.md.*2º.*AI_RESOURCE_SELECTION_MATRIX\.md.*3º.*AGENT_FRAMEWORK\.md/i);
  });

  it("Regressão Global 3: motion-design, frontend-implementation e quality-assurance totalmente saneadas", () => {
    const motion = read(".agents/skills/motion-design/SKILL.md");
    const motionSections = extractMarkdownSections(motion);
    assert.ok(motionSections.get("Núcleo Agnóstico"));
    assert.ok(motionSections.get("Adaptações WEB TEMPLATE"));
    assert.ok(motionSections.get("Projetos Independentes"));
    assert.equal(motionSections.get("Núcleo Agnóstico").includes("boilerplate"), false);

    const impl = read(".agents/skills/frontend-implementation/SKILL.md");
    assert.doesNotMatch(impl.split("---")[1], /React\/Next\.js/i);

    const qa = read(".agents/skills/quality-assurance/SKILL.md");
    for (const vp of ["1440px", "1024px", "768px", "390px", "320px"]) {
      assert.ok(qa.includes(vp), `quality-assurance deve cobrir ${vp}`);
    }
  });

  it("Regressão Global 4: Espelhos em .agents/roles sem Cat D e sincronizados com 5 viewports", () => {
    const feRole = read(".agents/roles/FRONTEND_SPECIALIST.md");
    const seoRole = read(".agents/roles/SEO_SPECIALIST.md");
    const qaRole = read(".agents/roles/QA_SPECIALIST.md");

    assert.match(feRole, /agnóstica à stack/i);
    assert.doesNotMatch(feRole, /^Implementa React\/Next\.js/m);
    assert.match(seoRole, /agnóstica à stack/i);
    assert.match(seoRole, /npm run validate:seo` apenas dentro do WEB TEMPLATE/i);
    for (const vp of ["1440px", "1024px", "768px", "390px", "320px"]) {
      assert.ok(qaRole.includes(vp), `QA_SPECIALIST.md deve cobrir ${vp}`);
    }
    assert.match(qaRole, /EACCES 127\.0\.0\.1/);
  });

  it("Regressão Global 5: Workflows harmonizados sem imposição universal de scripts/caminhos do boilerplate e links corrigidos", () => {
    const newFeatureWf = read(".agents/workflows/new-feature.md");
    const bugfixWf = read(".agents/workflows/bugfix.md");
    const perfWf = read(".agents/workflows/performance-audit.md");
    const contentKnow = read(".ai-workspace/knowledge/content/README.md");

    assert.ok(newFeatureWf.includes("docs/architecture/FEATURE_COMPATIBILITY_MATRIX.md"));
    assert.doesNotMatch(newFeatureWf, /priorizar Server Components.*Client Components(?![^\n]*WEB TEMPLATE)/i);
    assert.match(bugfixWf, /no WEB TEMPLATE `npm run test:e2e`/);
    assert.match(perfWf, /exclusivamente|apenas quando no WEB TEMPLATE/i);
    assert.ok(contentKnow.includes("docs/architecture/CONTENT_ARCHITECTURE.md"));
  });
});

describe("Sprint V2.2-FINAL-02 — A5 Integrity, Drift Prevention & Governance Hardening", () => {
  it("A5-1. opencode.jsonc não usa glob .agents/rules/*.md e isola PROJECT_GOVERNANCE.md", () => {
    const oc = JSON.parse(read("opencode.jsonc"));
    assert.equal(oc.instructions.includes(".agents/rules/*.md"), false);
    assert.equal(oc.instructions.includes(".agents/rules/PROJECT_GOVERNANCE.md"), false);
    assert.ok(oc.instructions.includes(".agents/rules/AGENT_FRAMEWORK.md"));
    assert.ok(oc.instructions.includes(".agents/rules/DECISION_POLICY.md"));
    assert.ok(read("AGENTS.md").includes("PROJECT_GOVERNANCE.md"));
  });

  it("A5-2. serena permanece desabilitada tanto em opencode.jsonc quanto no plugin mcp_config.json", () => {
    const oc = JSON.parse(read("opencode.jsonc"));
    const pluginMcp = JSON.parse(read(".agents/plugins/mcp-integrations/mcp_config.json"));
    assert.equal(oc.mcp.servers.serena.disabled, true);
    assert.equal(pluginMcp.mcpServers.serena.disabled, true);
  });

  it("A5-3. repomix.config.json protege segredos em subdiretórios e exclui higgsfield-*/references/**", () => {
    const repomix = JSON.parse(read("repomix.config.json"));
    assert.equal(repomix.security?.enableSecurityCheck, true);
    const ignore = repomix.ignore?.customPatterns ?? [];
    for (const pat of [
      "**/.env",
      "**/.env.*",
      "!**/.env.example",
      "**/*.jks",
      "**/*.keystore",
      "**/id_rsa*",
      "**/id_ed25519*",
      "**/credentials*.json",
      "**/.npmrc",
      ".agents/skills/higgsfield-*/references/**",
    ]) {
      assert.ok(ignore.includes(pat), `repomix.config.json deve excluir ${pat}`);
    }
  });

  it("A5-4. AI_CAPABILITY_REGISTRY.md documenta governança das 17 skills externas e proíbe curl | sh automático", () => {
    const reg = read("AI_CAPABILITY_REGISTRY.md");
    assert.match(reg, /Governança e Segurança de Skills Externas/);
    assert.match(reg, /skills-lock\.json/);
    assert.match(reg, /curl \.\.\. \| sh/i);
    assert.match(reg, /Nenhum agente pode executar automaticamente/i);
  });
});
