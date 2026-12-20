import { existsSync, readFileSync } from "node:fs";
import { join } from "node:path";
import { readProjectSiteConfig } from "./lib/site-config.mjs";

const root = process.cwd();
const out = join(root, "out");
const read = (file) => readFileSync(join(out, file), "utf8");
const fail = (message) => { throw new Error(message); };

const { siteName, baseUrl } = readProjectSiteConfig(root);

if (!existsSync(join(out, "index.html"))) fail("Static Export sem index.html");
const html = read("index.html");

const titleMatch = html.match(/<title>([^<]+)<\/title>/i);
if (!titleMatch || !titleMatch[1].trim()) fail("Title ausente ou vazio no HTML estático");
if (siteName && !titleMatch[1].includes(siteName)) {
  fail(`Title estático não contém o siteName configurado ("${siteName}"): "${titleMatch[1]}"`);
}
if (!/<meta\s+[^>]*name="description"[^>]*content="[^"]+"/i.test(html)) {
  fail("Description ausente ou vazia no HTML estático");
}
if (!html.includes("application/ld+json")) fail("JSON-LD ausente no HTML estático");
const jsonLdMatch = html.match(/<script type="application\/ld\+json">([\s\S]*?)<\/script>/);
if (!jsonLdMatch) fail("Bloco JSON-LD não encontrado");
try {
  JSON.parse(jsonLdMatch[1]);
} catch {
  fail("JSON-LD inválido");
}

if (!existsSync(join(out, "sitemap.xml"))) fail("sitemap.xml ausente");
const sitemap = read("sitemap.xml");
for (const internalRoute of ["/components", "/design-system", "/conversion", "/starter-kits"]) {
  if (sitemap.includes(internalRoute)) fail(`Sitemap incluiu rota interna: ${internalRoute}`);
}

if (!existsSync(join(out, "robots.txt"))) fail("robots.txt ausente");
const robots = read("robots.txt");
for (const disallowedRoute of ["/components", "/design-system", "/conversion", "/starter-kits"]) {
  if (!robots.includes(`Disallow: ${disallowedRoute}`)) {
    fail(`Robots sem bloqueio obrigatório para rota interna: ${disallowedRoute}`);
  }
}

if (baseUrl) {
  if (!html.includes(`rel="canonical"`) || !html.includes(baseUrl)) {
    fail(`Canonical ausente ou sem domínio configurado (${baseUrl}) no HTML estático`);
  }
  if (!sitemap.includes(`${baseUrl}/`)) {
    fail(`Sitemap sem URL absoluta configurada (${baseUrl}/)`);
  }
  if (!robots.includes(`Sitemap: ${baseUrl}/sitemap.xml`)) {
    fail(`Robots sem referência esperada ao sitemap (${baseUrl}/sitemap.xml)`);
  }
  console.log(`SEO validado no Static Export (${baseUrl}): metadata, canonical, JSON-LD, sitemap e robots`);
} else {
  if (/https?:\/\/(www\.)?example\.com/i.test(html) || /https?:\/\/(www\.)?example\.com/i.test(sitemap)) {
    fail("SEO fabricou domínio fictício (example.com) sem NEXT_PUBLIC_SITE_URL ou siteConfig.url");
  }
  console.log("SEO validado no Static Export (sem domínio público configurado): metadata, JSON-LD, sitemap sem URLs fabricadas e robots");
}
