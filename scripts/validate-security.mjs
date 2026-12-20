import { readFile } from "node:fs/promises";
import { join, resolve } from "node:path";
import { pathToFileURL } from "node:url";

const root = process.cwd();
const read = (file) => readFile(file, "utf8");
const fail = (message) => { throw new Error(message); };
const headers = await read("src/config/security.ts");
const htaccess = await read("public/.htaccess");
const env = await read(".env.example");
const jsonld = await read("src/components/seo/StructuredData.tsx");
const analytics = await read("src/lib/analytics/events.ts");
const whatsapp = await read("src/lib/conversion/whatsapp.ts");

for (const header of [
  "X-Content-Type-Options",
  "Referrer-Policy",
  "Permissions-Policy",
  "X-Frame-Options",
  "Strict-Transport-Security",
  "Content-Security-Policy",
]) {
  if (!headers.includes(header) || !htaccess.includes(header)) {
    fail(`Header ausente no Runtime ou Static Export: ${header}`);
  }
}

const { productionContentSecurityPolicy } = await import(pathToFileURL(resolve(join(root, "src/config/security.ts"))).href);

const htaccessCspMatch = htaccess.match(/Header always set Content-Security-Policy "([^"]+)"/);
if (!htaccessCspMatch) {
  fail("Diretiva Content-Security-Policy não encontrada em public/.htaccess");
}
const staticCsp = htaccessCspMatch[1];

for (const directive of [
  "default-src 'self'",
  "object-src 'none'",
  "frame-ancestors 'none'",
  "form-action",
  "frame-src",
  "media-src",
]) {
  if (!productionContentSecurityPolicy.includes(directive)) {
    fail(`Diretiva CSP ausente em productionContentSecurityPolicy: ${directive}`);
  }
  if (!staticCsp.includes(directive)) {
    fail(`Diretiva CSP ausente em public/.htaccess: ${directive}`);
  }
}

if (productionContentSecurityPolicy.includes("'unsafe-eval'") || /\s\*(?:\s|;|$)/.test(productionContentSecurityPolicy)) {
  fail("CSP de produção no Runtime não pode conter 'unsafe-eval' nem wildcard '*'");
}
if (staticCsp.includes("'unsafe-eval'") || /\s\*(?:\s|;|$)/.test(staticCsp)) {
  fail("CSP do Static Export (.htaccess) não pode conter 'unsafe-eval' nem wildcard '*'");
}
if (productionContentSecurityPolicy !== staticCsp) {
  fail("CSP padrão de produção do Runtime e do Static Export (.htaccess) estão divergentes");
}

if (!jsonld.includes('replace(/</g, "\\\\u003c")')) fail("JSON-LD sem escape de abertura de tag");
if (!whatsapp.includes("encodeURIComponent")) fail("URL WhatsApp sem codificação");
if (!analytics.includes("email|phone|message|name|address")) fail("Filtro de dados pessoais ausente no analytics");
const publicAssignments = env.split("\n").filter((line) => /^\s*NEXT_PUBLIC_[A-Z0-9_]+\s*=/.test(line));
if (publicAssignments.some((line) => /NEXT_PUBLIC_.*(TOKEN|SECRET|PASSWORD|KEY)/i.test(line))) fail("Segredo privado exposto em variável NEXT_PUBLIC");

console.log("Segurança estrutural validada: headers, CSP coerente (Runtime e Static Export), env, JSON-LD, WhatsApp e analytics");
