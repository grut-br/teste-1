import { createServer } from "node:http";
import { readFile, stat } from "node:fs/promises";
import { join } from "node:path";
import { cwd } from "node:process";
import { readProjectSiteConfig } from "./lib/site-config.mjs";

const root = cwd();
const output = join(root, "out");
const indexPath = join(output, "index.html");
await stat(indexPath);
const html = await readFile(indexPath, "utf8");
const staticHeadersPath = join(output, ".htaccess");
if (!(await stat(staticHeadersPath).then(() => true).catch(() => false))) {
  throw new Error("Configuração .htaccess de headers ausente no Static Export");
}
const htaccess = await readFile(staticHeadersPath, "utf8");
if (!htaccess.includes("Content-Security-Policy")) {
  throw new Error("Configuração .htaccess sem Content-Security-Policy");
}

const { siteName } = readProjectSiteConfig(root);
if (!/<!doctype html>/i.test(html) || !html.includes("<html") || !html.includes("<main")) {
  throw new Error("index.html não contém estrutura HTML mínima esperada");
}
const titleMatch = html.match(/<title>([^<]+)<\/title>/i);
if (!titleMatch || !titleMatch[1].trim()) {
  throw new Error("index.html não contém <title> válido");
}
if (siteName && !html.includes(siteName)) {
  throw new Error(`index.html não contém o siteName configurado ("${siteName}")`);
}

const labPath = join(output, "design-system.html");
if (await stat(labPath).then(() => true).catch(() => false)) {
  const labHtml = await readFile(labPath, "utf8");
  if (labHtml.includes("Três direções") || labHtml.includes("Laboratório de desenvolvimento")) {
    throw new Error("Laboratório visual vazou para o Static Export");
  }
}

const showcasePath = join(output, "components.html");
if (await stat(showcasePath).then(() => true).catch(() => false)) {
  const showcaseHtml = await readFile(showcasePath, "utf8");
  if (showcaseHtml.includes("Showcase de desenvolvimento") || showcaseHtml.includes("Estruturas que deixam espaço")) {
    throw new Error("Showcase de componentes vazou para o Static Export");
  }
}

const conversionPath = join(output, "conversion.html");
if (await stat(conversionPath).then(() => true).catch(() => false)) {
  const conversionHtml = await readFile(conversionPath, "utf8");
  if (conversionHtml.includes("Conversão sem backend") || conversionHtml.includes("Somente desenvolvimento")) {
    throw new Error("Showcase de conversão vazou para o Static Export");
  }
}

const starterKitPages = ["starter-kits.html", "starter-kits/institutional.html", "starter-kits/landing.html", "starter-kits/clinic.html", "starter-kits/professional.html", "starter-kits/local-business.html"];
for (const page of starterKitPages) {
  const path = join(output, page);
  if (await stat(path).then(() => true).catch(() => false)) {
    const starterHtml = await readFile(path, "utf8");
    if (starterHtml.includes("Starter Kit por intenção") || starterHtml.includes("Demonstração fictícia")) throw new Error(`Starter Kit vazou para o Static Export: ${page}`);
  }
}

const server = createServer(async (request, response) => {
  if (request.url !== "/") {
    response.writeHead(404).end();
    return;
  }
  response.setHeader("content-type", "text/html; charset=utf-8");
  response.end(html);
});

await new Promise((resolve) => server.listen(0, resolve));
const { port } = server.address();
const result = await fetch(`http://127.0.0.1:${port}/`);
if (result.status !== 200) {
  throw new Error(`Servidor estático respondeu HTTP ${result.status}`);
}
server.close();
console.log(`Static Export validado: ${indexPath} servido em HTTP ${result.status}; laboratórios sem conteúdo publicado`);
