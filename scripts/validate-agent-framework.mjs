import { existsSync, readdirSync, readFileSync } from "node:fs";
import { join } from "node:path";

const root = process.cwd();
const requiredSkills = [
  "briefing-strategy", "frontend-design", "copywriting",
  "frontend-implementation", "motion-design", "design-refinement",
  "seo-engineering", "accessibility-ux", "performance-engineering",
  "quality-assurance",
];
const fullstackSkills = [
  "backend-architecture", "application-security",
];
const official21stSkills = [
  "21st-cli-use", "21st-ai", "21st-registry", "21st-design-sync",
  "21st-ui-build", "21st-ui-explore", "21st-ui-review", "21st-video",
];
const officialHiggsfieldSkills = [
  "higgsfield-brandkit", "higgsfield-faceless-video", "higgsfield-generate",
  "higgsfield-marketplace-cards", "higgsfield-product-photoshoot", "higgsfield-soul-id",
  "higgsfield-video-explainer", "higgsfield-websites", "higgsfield-youtube-thumbnail",
];
const requiredWorkflows = [
  "init-project", "new-website", "new-landing-page", "new-page", "new-section", "new-feature",
  "design-review", "seo-audit", "performance-audit", "accessibility-audit",
  "bugfix", "pre-deploy",
];
const requiredDocsAndConfigs = [
  "FRAMEWORK_INDEX.md",
  "REPOSITORY_STRUCTURE.md",
  "AI_ARSENAL.md",
  "docs/history/audits/AI_ARSENAL_AUDIT_REPORT.md",
  "AI_CAPABILITY_REGISTRY.md",
  "OPERATIONAL_ENVIRONMENT_GUIDE.md",
  "AI_RESOURCE_SELECTION_MATRIX.md",
  "AI_COMMANDS_ARCHITECTURE.md",
  "docs/history/audits/SPRINT_A1_1_AUDIT_REPORT.md",
  "docs/history/audits/FULLSTACK_CAPABILITY_GAP_ANALYSIS.md",
  "PROJECT_STATUS.md",
  "playwright.config.ts",
  "lighthouserc.json",
  "repomix.config.json",
];

const assert = (condition, message) => {
  if (!condition) throw new Error(message);
};

for (const file of requiredDocsAndConfigs) {
  assert(existsSync(join(root, file)), `arquivo obrigatório ausente: ${file}`);
}

assert(existsSync(join(root, "opencode.jsonc")), "opencode.jsonc ausente");
const opencodeConfig = JSON.parse(readFileSync(join(root, "opencode.jsonc"), "utf8"));
assert(
  !opencodeConfig.instructions?.includes(".agents/workflows/*.md"),
  "opencode.jsonc não deve carregar todos os workflows globalmente em instructions"
);
assert(opencodeConfig.mcp?.servers?.["21st"]?.url === "https://21st.dev/api/mcp", "MCP 21st.dev ausente em opencode.jsonc");
assert(opencodeConfig.mcp?.servers?.higgsfield?.url === "https://mcp.higgsfield.ai/mcp", "MCP Higgsfield ausente em opencode.jsonc");
assert(opencodeConfig.mcp?.servers?.context7?.url === "https://mcp.context7.com/mcp", "MCP Context7 ausente em opencode.jsonc");
assert(Array.isArray(opencodeConfig.mcp?.servers?.repomix?.command), "MCP Repomix ausente em opencode.jsonc");
assert(Array.isArray(opencodeConfig.mcp?.servers?.serena?.command), "MCP Serena ausente em opencode.jsonc");

const pluginMcpPath = join(root, ".agents", "plugins", "mcp-integrations", "mcp_config.json");
assert(existsSync(pluginMcpPath), "mcp_config.json do plugin Antigravity ausente");
const pluginMcp = JSON.parse(readFileSync(pluginMcpPath, "utf8"));
assert(pluginMcp.mcpServers?.["21st"]?.url === "https://21st.dev/api/mcp", "MCP 21st.dev ausente no plugin Antigravity");
assert(pluginMcp.mcpServers?.higgsfield?.url === "https://mcp.higgsfield.ai/mcp", "MCP Higgsfield ausente no plugin Antigravity");
assert(pluginMcp.mcpServers?.context7?.url === "https://mcp.context7.com/mcp", "MCP Context7 ausente no plugin Antigravity");
assert(pluginMcp.mcpServers?.repomix?.command === "repomix", "MCP Repomix ausente no plugin Antigravity");
assert(pluginMcp.mcpServers?.serena?.command === "uvx", "MCP Serena ausente no plugin Antigravity");

const allExpectedSkills = [...requiredSkills, ...fullstackSkills, ...official21stSkills, ...officialHiggsfieldSkills];
for (const skill of allExpectedSkills) {
  const path = join(root, ".agents", "skills", skill, "SKILL.md");
  assert(existsSync(path), `skill ausente: ${skill}`);
  assert(readFileSync(path, "utf8").startsWith("---"), `frontmatter ausente: ${skill}`);
}

const workflowFiles = readdirSync(join(root, ".agents", "workflows")).filter((f) => f.endsWith(".md"));
const commandFiles = readdirSync(join(root, ".opencode", "commands")).filter((f) => f.endsWith(".md"));
assert(workflowFiles.length === requiredWorkflows.length, `contagem de workflows divergente (${workflowFiles.length} vs ${requiredWorkflows.length})`);
assert(commandFiles.length === requiredWorkflows.length, `contagem de commands divergente (${commandFiles.length} vs ${requiredWorkflows.length})`);

for (const workflow of requiredWorkflows) {
  const workflowPath = join(root, ".agents", "workflows", `${workflow}.md`);
  const commandPath = join(root, ".opencode", "commands", `${workflow}.md`);
  assert(existsSync(workflowPath), `workflow ausente: ${workflow}`);
  assert(existsSync(commandPath), `command ausente: ${workflow}`);
  const cmdContent = readFileSync(commandPath, "utf8");
  assert(cmdContent.includes(`.agents/workflows/${workflow}.md`), `command ${workflow} não referencia seu workflow`);
  assert(
    cmdContent.includes("AI_CAPABILITY_REGISTRY.md") || cmdContent.includes("Fallback"),
    `command ${workflow} sem referência a registry ou fallback`
  );
}

const frameworkIndex = readFileSync(join(root, "FRAMEWORK_INDEX.md"), "utf8");
assert(frameworkIndex.includes("Precedência Operacional") && frameworkIndex.includes("AI_CAPABILITY_REGISTRY.md"), "FRAMEWORK_INDEX.md sem regra de precedência do Registry");
assert(
  /Serena[^\n]*(desabilitada|fallback)/i.test(frameworkIndex),
  "FRAMEWORK_INDEX.md não pode citar Serena sem indicar que está desabilitada/com fallback"
);
assert(
  /21st\.dev[^\n]*(pre-flight|autenticado)/i.test(frameworkIndex),
  "FRAMEWORK_INDEX.md não pode citar 21st.dev sem condicionar ao pre-flight"
);
assert(
  /Higgsfield[^\n]*(desconectado|autorização explícita)/i.test(frameworkIndex),
  "FRAMEWORK_INDEX.md deve distinguir estado do Higgsfield e exigir autorização"
);

const registryContent = readFileSync(join(root, "AI_CAPABILITY_REGISTRY.md"), "utf8");
assert(registryContent.includes("Resource Usage Log"), "AI_CAPABILITY_REGISTRY.md sem seção Resource Usage Log");
assert(registryContent.includes("Matriz de Estado em 4 Dimensões"), "AI_CAPABILITY_REGISTRY.md sem matriz de estado em 4 dimensões");

const matrixContent = readFileSync(join(root, "AI_RESOURCE_SELECTION_MATRIX.md"), "utf8");
assert(matrixContent.includes("Resource Selection Plan"), "AI_RESOURCE_SELECTION_MATRIX.md sem template Resource Selection Plan");
for (const fullstackCategory of ["Arquitetura de aplicação", "Backend", "Banco de dados", "API", "Autenticação e autorização", "Segurança aplicada", "Integrações", "Testes server-side", "Observabilidade"]) {
  assert(matrixContent.includes(fullstackCategory), `AI_RESOURCE_SELECTION_MATRIX.md sem categoria ${fullstackCategory}`);
}

const lpWorkflow = readFileSync(join(root, ".agents", "workflows", "new-landing-page.md"), "utf8");
for (const phase of ["Fase 1", "Fase 2", "Fase 3", "Fase 4", "Fase 5", "Fase 6", "Fase 7"]) {
  assert(lpWorkflow.includes(phase), `new-landing-page.md sem ${phase}`);
}

const openCodeAgents = readdirSync(join(root, ".opencode", "agents")).filter((f) => f.endsWith(".md"));
const roleMirrors = readdirSync(join(root, ".agents", "roles")).filter((f) => f.endsWith(".md"));
assert(openCodeAgents.length === 5, "papéis OpenCode incompletos (devem ser exatamente 5)");
assert(roleMirrors.length === 5, "espelhos .agents/roles incompletos (devem ser exatamente 5)");
assert(Object.keys(opencodeConfig.agents ?? {}).length === 5, "papéis em opencode.jsonc devem ser exatamente 5");

console.log(
  `Agent Framework V2.2 validado: ${requiredSkills.length} skills base + ${fullstackSkills.length} skills full-stack + ${official21stSkills.length} skills 21st.dev + ${officialHiggsfieldSkills.length} skills Higgsfield (${allExpectedSkills.length} total), ${requiredWorkflows.length} workflows/comandos, 5 papéis consistentes, 5 MCPs configurados`
);
