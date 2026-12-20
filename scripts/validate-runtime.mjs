import { spawn } from "node:child_process";
import { fileURLToPath } from "node:url";

const nextBin = fileURLToPath(new URL("../node_modules/next/dist/bin/next", import.meta.url));
const server = spawn(process.execPath, [nextBin, "start", "-p", "4174"], {
  stdio: "ignore",
});

let response;
for (let attempt = 0; attempt < 20; attempt += 1) {
  await new Promise((resolve) => setTimeout(resolve, 500));
  try {
    response = await fetch("http://127.0.0.1:4174/");
    break;
  } catch {
    // O servidor ainda pode estar inicializando.
  }
}

if (!response || response.status !== 200) {
  server.kill();
  throw new Error("Next.js Runtime não respondeu HTTP 200");
}

for (const header of [
  "x-content-type-options",
  "referrer-policy",
  "permissions-policy",
  "x-frame-options",
  "strict-transport-security",
  "content-security-policy",
]) {
  if (!response.headers.get(header)) {
    server.kill();
    throw new Error(`Header de segurança ausente no Runtime: ${header}`);
  }
}

const runtimeCsp = response.headers.get("content-security-policy") || "";
if (runtimeCsp.includes("'unsafe-eval'") || !runtimeCsp.includes("default-src 'self'")) {
  server.kill();
  throw new Error(`CSP de produção inválida no Runtime: ${runtimeCsp}`);
}

const labResponse = await fetch("http://127.0.0.1:4174/design-system");
if (labResponse.status !== 404) {
  server.kill();
  throw new Error(`Laboratório deveria responder 404 em produção, recebeu HTTP ${labResponse.status}`);
}

const showcaseResponse = await fetch("http://127.0.0.1:4174/components");
if (showcaseResponse.status !== 404) {
  server.kill();
  throw new Error(`Showcase deveria responder 404 em produção, recebeu HTTP ${showcaseResponse.status}`);
}

const conversionResponse = await fetch("http://127.0.0.1:4174/conversion");
if (conversionResponse.status !== 404) {
  server.kill();
  throw new Error(`Showcase de conversão deveria responder 404 em produção, recebeu HTTP ${conversionResponse.status}`);
}

for (const path of ["/starter-kits", "/starter-kits/institutional", "/starter-kits/landing", "/starter-kits/clinic", "/starter-kits/professional", "/starter-kits/local-business"]) {
  const starterResponse = await fetch(`http://127.0.0.1:4174${path}`);
  if (starterResponse.status !== 404) {
    server.kill();
    throw new Error(`Starter Kit deveria responder 404 em produção: ${path} recebeu HTTP ${starterResponse.status}`);
  }
}

const sitemapResponse = await fetch("http://127.0.0.1:4174/sitemap.xml");
const robotsResponse = await fetch("http://127.0.0.1:4174/robots.txt");
if (sitemapResponse.status !== 200 || robotsResponse.status !== 200) {
  server.kill();
  throw new Error(`SEO Runtime inválido: sitemap=${sitemapResponse.status}, robots=${robotsResponse.status}`);
}

server.kill();
console.log(`Next.js Runtime validado em HTTP ${response.status}; SEO endpoints HTTP 200; laboratórios HTTP 404`);
