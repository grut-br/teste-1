import { readFile } from "node:fs/promises";
import { existsSync } from "node:fs";
import { registerHooks } from "node:module";
import { join, resolve } from "node:path";
import { pathToFileURL } from "node:url";

const root = process.cwd();
const read = (file) => readFile(join(root, file), "utf8");
const fail = (message) => { throw new Error(message); };

registerHooks({
  resolve(specifier, context, nextResolve) {
    if (specifier.startsWith("@/")) {
      const relativeTarget = specifier.slice(2);
      const candidates = [
        join(root, "src", `${relativeTarget}.ts`),
        join(root, "src", `${relativeTarget}.tsx`),
        join(root, "src", relativeTarget, "index.ts"),
      ];
      const match = candidates.find((candidate) => existsSync(candidate));
      if (match) {
        return nextResolve(pathToFileURL(resolve(match)).href, context);
      }
    }
    return nextResolve(specifier, context);
  },
});

const catalog = await read("src/starter-kits/catalog.ts");
const route = await read("src/app/starter-kits/[kit]/page.tsx");
const renderer = await read("src/starter-kits/StarterKitPage.tsx");
const expected = ["institutional", "landing", "clinic", "professional", "local-business"];

for (const id of expected) if (!catalog.includes(`${id}: {`) && !catalog.includes(`"${id}": {`)) fail(`Starter Kit ausente: ${id}`);
if (!route.includes('process.env.NODE_ENV === "production"')) fail("Rotas dos Starter Kits sem proteção de produção");
if (!renderer.includes("ContactForm") || !renderer.includes("CTASection")) fail("Starter Kits sem integração de conversão");
if (!renderer.includes('data-theme={kit.theme}')) fail("Starter Kits sem identidade visual configurável");
if (!catalog.includes("Demonstração fictícia")) fail("Conteúdo demonstrativo não está identificado");

const { starterKitCatalog } = await import(pathToFileURL(resolve(join(root, "src/starter-kits/catalog.ts"))).href);
const defaultAnchors = {
  about: "sobre",
  features: "servicos",
  process: "processo",
  faq: "duvidas",
  gallery: "galeria",
  testimonials: "prova-social",
};

for (const id of expected) {
  const kit = starterKitCatalog[id];
  const validAnchors = new Set([kit.contactAnchor ?? "contato"]);
  kit.sections.forEach((section, index) => {
    const resolvedId = section.id ?? (section.type === "stats" ? `destaques-${index}` : defaultAnchors[section.type]);
    validAnchors.add(resolvedId);
  });

  const allLinks = [...kit.navigation, ...kit.hero.actions, kit.cta.action];
  for (const link of allLinks) {
    if (link.href.startsWith("#")) {
      const targetId = link.href.slice(1);
      if (!validAnchors.has(targetId)) {
        fail(`Âncora interna inválida no Starter Kit "${id}": ${link.href} (disponíveis: ${[...validAnchors].join(", ")})`);
      }
    }
  }
}

const out = join(root, "out");
if (existsSync(out)) {
  const files = ["starter-kits.html", ...expected.map((id) => join("starter-kits", `${id}.html`))];
  for (const file of files) {
    const path = join(out, file);
    if (existsSync(path)) {
      const html = await readFile(path, "utf8");
      if (html.includes("Starter Kit por intenção") || html.includes("Demonstração fictícia")) fail(`Conteúdo de Starter Kit vazou no Static Export: ${file}`);
    }
  }
}

console.log("Starter Kits validados: 5 contratos, composição compartilhada, âncoras internas íntegras, conversão e proteção de produção");
