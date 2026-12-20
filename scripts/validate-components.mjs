import { existsSync, readFileSync } from "node:fs";
import { join } from "node:path";

const root = process.cwd();
const components = [
  "layout/Header.tsx", "layout/Footer.tsx", "layout/Breadcrumb.tsx",
  "sections/Hero.tsx", "sections/AboutSection.tsx", "sections/FeatureGrid.tsx",
  "sections/ProcessSteps.tsx", "sections/StatsSection.tsx",
  "sections/TestimonialGrid.tsx", "sections/FAQSection.tsx",
  "sections/GallerySection.tsx", "sections/CTASection.tsx",
];

for (const component of components) {
  if (!existsSync(join(root, "src/components", component))) throw new Error(`Componente ausente: ${component}`);
}

const header = readFileSync(join(root, "src/components/layout/Header.tsx"), "utf8");
if (!header.includes('"use client"') || !header.includes("aria-expanded") || !header.includes("aria-controls")) {
  throw new Error("Header mobile não possui contrato acessível esperado");
}

for (const section of ["Hero", "FeatureGrid", "FAQSection", "CTASection"]) {
  const file = section === "FAQSection" ? "FAQSection.tsx" : `${section}.tsx`;
  const source = readFileSync(join(root, "src/components/sections", file), "utf8");
  if (source.includes('"use client"')) throw new Error(`${section} virou Client Component sem necessidade`);
}

for (const doc of ["README.md", "API.md", "RESPONSIVENESS.md", "CREATING_NEW.md"]) {
  if (!existsSync(join(root, "docs/components", doc))) throw new Error(`Documentação ausente: ${doc}`);
}

console.log(`Biblioteca validada: ${components.length} componentes, Header interativo, seções Server e documentação`);
