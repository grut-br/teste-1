import { spawnSync } from "node:child_process";
import { readFile } from "node:fs/promises";
import { join } from "node:path";

const root = process.cwd();
const read = (file) => readFile(join(root, file), "utf8");
const fail = (message) => { throw new Error(message); };

const form = await read("src/features/contact/ContactForm.tsx");
const whatsapp = await read("src/lib/conversion/whatsapp.ts");
const analytics = await read("src/lib/analytics/events.ts");
const showcase = await read("src/app/conversion/page.tsx");

if (form.includes("arguments[0]")) fail("ContactForm não pode obter props por arguments");
for (const required of ["validateContactForm", "createWhatsAppUrl", "role=\"status\"", "disabled={submitting}"]) {
  if (!form.includes(required)) fail(`ContactForm sem requisito: ${required}`);
}
if (!whatsapp.includes("encodeURIComponent") || !whatsapp.includes("normalizeWhatsAppPhone")) fail("WhatsApp sem codificação ou validação de telefone");
for (const event of ["cta_click", "whatsapp_click", "form_start", "form_validation_error", "form_submit_intent"]) {
  if (!analytics.includes(`\"${event}\"`)) fail(`Evento ausente: ${event}`);
}
for (const personalKey of ["email", "phone", "message", "name", "address"]) {
  if (!analytics.includes(personalKey)) fail(`Filtro de privacidade ausente para: ${personalKey}`);
}
for (const governanceToken of ["conversionConfig", "enabled", "requiresConsent"]) {
  if (!analytics.includes(governanceToken)) fail(`Governança de analytics ausente em events.ts: ${governanceToken}`);
}
if (!showcase.includes('process.env.NODE_ENV === "production"')) fail("Showcase de conversão sem proteção de produção");

const testRun = spawnSync(process.execPath, ["--test", "tests/unit/analytics-events.test.mjs"], { stdio: "inherit" });
if (testRun.status !== 0) {
  fail("Testes unitários de analytics falharam");
}

console.log("Conversão validada: formulário, WhatsApp, eventos seguros, governança de consentimento e showcase protegido");
