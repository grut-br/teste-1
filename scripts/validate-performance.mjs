import { readdir, readFile, stat } from "node:fs/promises";
import { join } from "node:path";

const root = process.cwd();
const sourceRoot = join(root, "src");
const clientFiles = [];
const imageFiles = [];

async function walk(directory) {
  for (const entry of await readdir(directory, { withFileTypes: true })) {
    const path = join(directory, entry.name);
    if (entry.isDirectory()) await walk(path);
    else if (/\.(ts|tsx)$/.test(entry.name)) {
      const source = await readFile(path, "utf8");
      if (source.includes('"use client"')) clientFiles.push(path);
      if (source.includes("<img") && !source.includes("next/image")) imageFiles.push(path);
    }
  }
}

await walk(sourceRoot);
if (clientFiles.length > 6) throw new Error(`Orçamento excedido: ${clientFiles.length} arquivos Client Component (limite 6)`);
if (imageFiles.length) throw new Error(`Imagem sem next/image encontrada: ${imageFiles.join(", ")}`);

const chunksDirectory = join(root, ".next", "static", "chunks");
let javascriptBytes = 0;
try {
  for (const entry of await readdir(chunksDirectory, { withFileTypes: true })) {
    if (entry.isFile() && entry.name.endsWith(".js")) javascriptBytes += (await stat(join(chunksDirectory, entry.name))).size;
  }
} catch {
  console.log("INFORMATIVO: .next ainda não existe; execute um build antes da medição de JavaScript.");
}

if (javascriptBytes > 350 * 1024) {
  console.log(`AVISO MÉDIO: JavaScript compilado totaliza ${(javascriptBytes / 1024).toFixed(1)} KiB; investigar antes de adicionar dependências.`);
} else {
  console.log(`PASSOU: ${clientFiles.length} Client Components e ${(javascriptBytes / 1024).toFixed(1)} KiB de JavaScript compilado.`);
}
console.log("INFORMATIVO: LCP, INP e CLS exigem medição em navegador e condições reais; este script valida orçamento estrutural.");
