import { readFile } from "node:fs/promises";

const read = (file) => readFile(file, "utf8");
const fail = (message) => { throw new Error(message); };
const layout = await read("src/app/layout.tsx");
const header = await read("src/components/layout/Header.tsx");
const form = await read("src/features/contact/ContactForm.tsx");
const css = await read("src/styles/globals.css");
const gallery = await read("src/components/sections/GallerySection.tsx");

if (!layout.includes('<html lang="pt-BR">')) fail("Documento sem idioma explícito");
if (!header.includes("aria-expanded") || !header.includes("aria-controls")) fail("Menu sem estado acessível");
for (const requirement of ["aria-invalid", "aria-describedby", "role=\"alert\"", "role=\"status\"", "useId"]) {
  if (!form.includes(requirement)) fail(`Formulário sem requisito acessível: ${requirement}`);
}
if (!css.includes(":focus-visible")) fail("Foco visível não encontrado");
if (!css.includes("prefers-reduced-motion")) fail("Reduced motion não encontrado");
if (!gallery.includes("alt={item.image.alt}")) fail("Imagem da galeria sem alt tipado");

console.log("Acessibilidade estrutural validada: idioma, menu, formulário, foco, imagens e reduced motion");
console.log("INFORMATIVO: axe, leitor de tela e inspeção visual real exigem navegador; não foram simulados.");
