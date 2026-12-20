import { existsSync, readFileSync } from "node:fs";
import { join } from "node:path";

const root = process.cwd();
const required = [
  "src/config/visual.ts",
  "src/styles/globals.css",
  "src/components/ui/Button.tsx",
  "src/components/ui/Container.tsx",
  "src/components/ui/Stack.tsx",
  "src/components/ui/Text.tsx",
  "src/components/ui/Heading.tsx",
  "src/components/ui/Badge.tsx",
  "src/components/ui/Surface.tsx",
  "src/components/ui/StyledLink.tsx",
  "src/app/design-system/page.tsx",
];

for (const file of required) {
  if (!existsSync(join(root, file))) throw new Error(`Arquivo ausente: ${file}`);
}

const css = readFileSync(join(root, "src/styles/globals.css"), "utf8");
const visual = readFileSync(join(root, "src/config/visual.ts"), "utf8");
for (const token of ["--color-background", "--color-primary", "--color-focus-ring", "--duration-fast", "--ease-standard"]) {
  if (!css.includes(token)) throw new Error(`Token ausente: ${token}`);
}
for (const theme of ["clinic", "editorial", "technology"]) {
  const found = theme === "clinic"
    ? visual.includes(`id: "${theme}"`)
    : css.includes(`[data-theme=\"${theme}\"]`);
  if (!found) throw new Error(`Tema ausente: ${theme}`);
}

const lab = readFileSync(join(root, "src/app/design-system/page.tsx"), "utf8");
if (!lab.includes('process.env.NODE_ENV === "production"') || !lab.includes("notFound()")) {
  throw new Error("Laboratório sem bloqueio de produção");
}

console.log("Design System validado: tokens, componentes, 3 temas e bloqueio de produção");
