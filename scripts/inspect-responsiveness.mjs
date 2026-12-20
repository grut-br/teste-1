import { existsSync, mkdirSync, writeFileSync } from "node:fs";
import { join } from "node:path";
import { spawn, spawnSync } from "node:child_process";
import { chromium } from "@playwright/test";

const root = process.cwd();
const visualDir = join(root, "reports", "visual");
mkdirSync(visualDir, { recursive: true });

const VIEWPORTS = [
  { name: "mobile-320", width: 320, height: 568 },
  { name: "mobile-390", width: 390, height: 844 },
  { name: "tablet-768", width: 768, height: 1024 },
  { name: "laptop-1024", width: 1024, height: 768 },
  { name: "desktop-1440", width: 1440, height: 900 },
];

const ROUTES = [
  { path: "/", slug: "home", isStarterKit: false },
  { path: "/starter-kits/institutional", slug: "institutional", isStarterKit: true },
  { path: "/starter-kits/landing", slug: "landing", isStarterKit: true },
  { path: "/starter-kits/clinic", slug: "clinic", isStarterKit: true },
  { path: "/starter-kits/professional", slug: "professional", isStarterKit: true },
  { path: "/starter-kits/local-business", slug: "local-business", isStarterKit: true },
];

function killProcessTree(pid) {
  if (!pid) return;
  if (process.platform === "win32") {
    spawnSync("taskkill", ["/pid", String(pid), "/t", "/f"], { stdio: "ignore" });
  } else {
    try {
      process.kill(-pid, "SIGKILL");
    } catch {
      // ignora
    }
  }
}

async function waitForServer(url, attempts = 60) {
  for (let i = 0; i < attempts; i += 1) {
    try {
      const res = await fetch(url);
      if (res.ok) return;
    } catch {
      // servidor inicializando
    }
    await new Promise((r) => setTimeout(r, 500));
  }
  throw new Error(`Servidor ${url} não respondeu a tempo`);
}

const port = 3106;
const nextBin = join(root, "node_modules", "next", "dist", "bin", "next");
const devServer = spawn(process.execPath, [nextBin, "dev", "--port", String(port)], {
  stdio: "ignore",
  detached: process.platform !== "win32",
});

const findings = [];
const checks = [];

try {
  await waitForServer(`http://127.0.0.1:${port}/`);
  const chromePath = "C:\\Program Files\\Google\\Chrome\\Application\\chrome.exe";
  const browser = await chromium.launch({
    ...(existsSync(chromePath) ? { executablePath: chromePath } : {}),
    headless: true,
  });

  try {
    for (const route of ROUTES) {
      for (const vp of VIEWPORTS) {
        const context = await browser.newContext({ viewport: { width: vp.width, height: vp.height } });
        const page = await context.newPage();

        const pageErrors = [];
        const consoleErrors = [];
        page.on("pageerror", (err) => pageErrors.push(err.message));
        page.on("console", (msg) => {
          if (msg.type() === "error" && !msg.text().includes("favicon.ico") && !msg.text().includes("404 (Not Found)")) {
            consoleErrors.push(msg.text());
          }
        });

        const url = `http://127.0.0.1:${port}${route.path}`;
        const response = await page.goto(url, { waitUntil: "networkidle" });
        const status = response?.status() ?? 0;

        const audit = await page.evaluate(() => {
          const docOverflow = document.documentElement.scrollWidth > window.innerWidth;
          const scrollWidth = document.documentElement.scrollWidth;
          const innerWidth = window.innerWidth;

          const headings = Array.from(document.querySelectorAll("h1, h2, h3, h4, h5, h6")).map((h) => Number(h.tagName[1]));
          const h1Count = headings.filter((lvl) => lvl === 1).length;
          let headingJump = false;
          for (let i = 1; i < headings.length; i += 1) {
            if (headings[i] - headings[i - 1] > 1) headingJump = true;
          }

          const hasMain = Boolean(document.querySelector("main"));
          const hasHeader = Boolean(document.querySelector("header"));
          const hasFooter = Boolean(document.querySelector("footer"));

          const headerToggle = document.querySelector("header button[aria-expanded]");
          const toggleVisible = headerToggle ? getComputedStyle(headerToggle).display !== "none" : false;
          const navEl = document.querySelector("header nav");
          const navVisible = navEl ? getComputedStyle(navEl).display !== "none" : false;

          const interactiveEls = Array.from(document.querySelectorAll("a, button, summary, input:not([type='checkbox']), textarea, select"));
          const smallTargets = [];
          for (const el of interactiveEls) {
            const rect = el.getBoundingClientRect();
            const style = getComputedStyle(el);
            if (style.display === "none" || style.visibility === "hidden" || rect.width === 0 || rect.height === 0) continue;
            if (rect.height < 44 || rect.width < 44) {
              // links inline de texto naturalmente têm altura de linha < 44px; destacamos botões/controles com box < 44px
              const isButtonOrControl = el.tagName === "BUTTON" || el.classList.contains("ds-button") || el.tagName === "INPUT" || el.tagName === "SELECT" || el.tagName === "TEXTAREA";
              if (isButtonOrControl) {
                smallTargets.push({
                  tag: el.tagName.toLowerCase(),
                  text: (el.textContent || el.getAttribute("name") || "").trim().slice(0, 40),
                  width: Math.round(rect.width),
                  height: Math.round(rect.height),
                });
              }
            }
          }

          const imgs = Array.from(document.querySelectorAll("img"));
          const brokenImgs = imgs.filter((img) => !img.complete || img.naturalWidth === 0).length;
          const missingAltImgs = imgs.filter((img) => img.getAttribute("alt") === null).length;

          const bodyBg = getComputedStyle(document.body).backgroundColor;
          const wrapper = document.querySelector(".starter-kit-demo");
          const wrapperBg = wrapper ? getComputedStyle(wrapper).backgroundColor : null;
          const wrapperColor = wrapper ? getComputedStyle(wrapper).color : null;

          return {
            docOverflow,
            scrollWidth,
            innerWidth,
            h1Count,
            headingJump,
            hasMain,
            hasHeader,
            hasFooter,
            toggleVisible,
            navVisible,
            smallTargets,
            brokenImgs,
            missingAltImgs,
            bodyBg,
            wrapperBg,
            wrapperColor,
          };
        });

        // Testar teclado (Tab) e foco visível
        await page.keyboard.press("Tab");
        const focusInfo = await page.evaluate(() => {
          const active = document.activeElement;
          if (!active || active === document.body) return { focused: false };
          const style = getComputedStyle(active);
          return {
            focused: true,
            tag: active.tagName.toLowerCase(),
            outlineStyle: style.outlineStyle,
            outlineWidth: style.outlineWidth,
          };
        });

        // Testar interação (menu mobile em 320/390 nos Starter Kits, ou botão na home) e medir tempo de resposta
        let interactionMs = null;
        let mobileMenuWorks = null;
        if (route.isStarterKit && vp.width < 768) {
          const toggle = page.locator("header button[aria-expanded]");
          if (await toggle.isVisible()) {
            const t0 = await page.evaluate(() => performance.now());
            await toggle.click();
            const expanded = await toggle.getAttribute("aria-expanded");
            const t1 = await page.evaluate(() => performance.now());
            interactionMs = Math.round((t1 - t0) * 10) / 10;
            mobileMenuWorks = expanded === "true";
            // fecha novamente para screenshot limpo
            await toggle.click();
          }
        } else {
          const btn = page.locator("button:visible, summary:visible").first();
          if (await btn.count()) {
            const t0 = await page.evaluate(() => performance.now());
            await btn.click();
            const t1 = await page.evaluate(() => performance.now());
            interactionMs = Math.round((t1 - t0) * 10) / 10;
          }
        }

        // Capturar screenshots para / e /starter-kits/landing em todos os 5 viewports, e demais kits em 390 e 1440
        const shouldCapture =
          route.slug === "home" ||
          route.slug === "landing" ||
          vp.width === 390 ||
          vp.width === 1440;

        let screenshotFile = null;
        if (shouldCapture) {
          screenshotFile = `${route.slug}-${vp.width}.png`;
          await page.screenshot({ path: join(visualDir, screenshotFile), fullPage: true });
        }

        checks.push({
          route: route.path,
          viewport: vp.width,
          status,
          ...audit,
          focusInfo,
          interactionMs,
          mobileMenuWorks,
          pageErrors,
          consoleErrors,
          screenshotFile,
        });

        if (audit.docOverflow) {
          findings.push({ severity: "P0", route: route.path, viewport: vp.width, issue: `Overflow horizontal (${audit.scrollWidth} > ${audit.innerWidth})` });
        }
        if (audit.h1Count !== 1 || audit.headingJump) {
          findings.push({ severity: "P1", route: route.path, viewport: vp.width, issue: `Hierarquia de headings (h1Count=${audit.h1Count}, jump=${audit.headingJump})` });
        }
        if (route.isStarterKit && audit.wrapperBg === "rgba(0, 0, 0, 0)") {
          findings.push({ severity: "P1", route: route.path, viewport: vp.width, issue: `.starter-kit-demo com background transparente (${audit.wrapperBg}) sobre body (${audit.bodyBg})` });
        }
        if (audit.smallTargets.length > 0) {
          findings.push({ severity: "P2", route: route.path, viewport: vp.width, issue: `Alvos de toque < 44px: ${JSON.stringify(audit.smallTargets)}` });
        }

        await context.close();
      }
    }
  } finally {
    await browser.close();
  }
} finally {
  killProcessTree(devServer.pid);
}

writeFileSync(join(visualDir, "responsiveness-report.json"), JSON.stringify({ generatedAt: new Date().toISOString(), checks, findings }, null, 2));

console.log(`Inspeção responsiva concluída: ${checks.length} combinações rota×viewport.`);
console.log(`Achados detectados: ${findings.length}`);
for (const f of findings) {
  console.log(`- [${f.severity}] ${f.route} (${f.viewport}px): ${f.issue}`);
}
