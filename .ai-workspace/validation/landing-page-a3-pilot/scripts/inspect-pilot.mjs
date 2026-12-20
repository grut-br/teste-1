import fs from "node:fs";
import http from "node:http";
import path from "node:path";
import AxeBuilder from "@axe-core/playwright";
import { chromium } from "@playwright/test";

const pilotRoot = path.resolve(import.meta.dirname, "..");
const passName = process.argv[2] || "pass-1";
const outDir = path.join(pilotRoot, "evidences", passName);
fs.mkdirSync(outDir, { recursive: true });

const MIME_TYPES = {
  ".html": "text/html; charset=utf-8",
  ".css": "text/css; charset=utf-8",
  ".js": "application/javascript; charset=utf-8",
  ".svg": "image/svg+xml",
  ".json": "application/json; charset=utf-8",
  ".png": "image/png",
};

const VIEWPORTS = [
  { width: 320, height: 640, fullPage: false },
  { width: 390, height: 844, fullPage: true },
  { width: 768, height: 1024, fullPage: false },
  { width: 1024, height: 768, fullPage: false },
  { width: 1440, height: 900, fullPage: true },
];

function startStaticServer() {
  const server = http.createServer((req, res) => {
    const reqUrl = new URL(req.url || "/", "http://127.0.0.1");
    let relPath = decodeURIComponent(reqUrl.pathname);
    if (relPath === "/") {
      relPath = "/index.html";
    }
    const resolved = path.resolve(pilotRoot, `.${relPath}`);
    if (!resolved.startsWith(pilotRoot) || !fs.existsSync(resolved)) {
      res.writeHead(404, { "content-type": "text/plain; charset=utf-8" });
      res.end("Not Found");
      return;
    }

    const ext = path.extname(resolved).toLowerCase();
    const contentType = MIME_TYPES[ext] || "application/octet-stream";
    res.writeHead(200, { "content-type": contentType });
    fs.createReadStream(resolved).pipe(res);
  });

  return new Promise((resolve, reject) => {
    server.once("error", reject);
    server.listen(0, "127.0.0.1", () => {
      const address = server.address();
      if (!address || typeof address === "string") {
        reject(new Error("Invalid server address"));
        return;
      }
      resolve({
        server,
        baseUrl: `http://127.0.0.1:${address.port}`,
      });
    });
  });
}

async function runInspection() {
  const { server, baseUrl } = await startStaticServer();
  let browser;
  const consoleErrors = [];
  const pageErrors = [];
  const failedRequests = [];

  try {
    try {
      browser = await chromium.launch({ channel: "chrome", headless: true });
    } catch {
      browser = await chromium.launch({ headless: true });
    }

    const context = await browser.newContext();
    const page = await context.newPage();

    page.on("console", (msg) => {
      if (msg.type() === "error") {
        consoleErrors.push(msg.text());
      }
    });
    page.on("pageerror", (err) => {
      pageErrors.push(err.message);
    });
    page.on("requestfailed", (req) => {
      failedRequests.push(`${req.url()} (${req.failure()?.errorText || "failed"})`);
    });

    const viewportResults = [];

    for (const vp of VIEWPORTS) {
      await page.setViewportSize({ width: vp.width, height: vp.height });
      await page.goto(baseUrl, { waitUntil: "networkidle" });

      const metrics = await page.evaluate(() => {
        const docEl = document.documentElement;
        const h1 = document.querySelector("h1");
        const primaryCta = document.querySelector(".hero__actions .btn--primary");
        const diagramImg = document.querySelector(".hero__diagram");
        const header = document.querySelector(".site-header");

        const h1Rect = h1 ? h1.getBoundingClientRect() : null;
        const ctaRect = primaryCta ? primaryCta.getBoundingClientRect() : null;
        const headerRect = header ? header.getBoundingClientRect() : null;

        return {
          innerWidth: window.innerWidth,
          scrollWidth: docEl.scrollWidth,
          horizontalOverflowPx: Math.max(0, docEl.scrollWidth - window.innerWidth),
          headerHeight: headerRect ? Math.round(headerRect.height) : 0,
          h1Top: h1Rect ? Math.round(h1Rect.top) : null,
          h1FontSize: h1 ? getComputedStyle(h1).fontSize : null,
          ctaVisibleInFold: ctaRect
            ? ctaRect.top >= 0 && ctaRect.bottom <= window.innerHeight
            : false,
          ctaHeight: ctaRect ? Math.round(ctaRect.height) : 0,
          diagramLoaded:
            diagramImg instanceof HTMLImageElement &&
            diagramImg.complete &&
            diagramImg.naturalWidth > 0,
        };
      });

      await page.screenshot({
        path: path.join(outDir, `viewport-${vp.width}.png`),
        fullPage: false,
      });

      if (vp.fullPage) {
        await page.screenshot({
          path: path.join(outDir, `fullpage-${vp.width}.png`),
          fullPage: true,
        });
      }

      viewportResults.push({
        width: vp.width,
        height: vp.height,
        ...metrics,
      });
    }

    // Mobile menu interaction test at 390px
    await page.setViewportSize({ width: 390, height: 844 });
    await page.goto(baseUrl, { waitUntil: "networkidle" });
    await page.click("#menu-toggle");
    const mobileMenuExpanded = await page.getAttribute("#menu-toggle", "aria-expanded");
    const navVisible = await page.isVisible("#primary-nav");
    await page.keyboard.press("Escape");
    const mobileMenuAfterEsc = await page.getAttribute("#menu-toggle", "aria-expanded");

    // FAQ + Form interaction tests at 1440px
    await page.setViewportSize({ width: 1440, height: 900 });
    await page.goto(baseUrl, { waitUntil: "networkidle" });

    // Trigger empty submit to validate accessible error states
    await page.click('#diagnostic-form button[type="submit"]');
    const invalidNameAttr = await page.getAttribute("#contact-name", "aria-invalid");
    const nameErrorText = await page.textContent("#contact-name-error");

    // Fill and submit valid demonstrative form
    await page.fill("#contact-name", "Ricardo Alves — Engenharia Predial");
    await page.fill("#contact-email", "ricardo@clinica-exemplo.test");
    await page.selectOption("#facility-type", "clinica");
    await page.selectOption("#hvac-system", "vrf");
    await page.fill("#scope-notes", "Avaliação inicial de salas clínicas.");
    await page.click('#diagnostic-form button[type="submit"]');
    const formFeedbackVisible = await page.isVisible("#form-feedback");
    const formFeedbackText = await page.textContent("#form-feedback");

    // axe-core accessibility audits on Desktop (1440) and Mobile (390)
    const axeResults = {};
    for (const width of [1440, 390]) {
      await page.setViewportSize({ width, height: width === 1440 ? 900 : 844 });
      await page.goto(baseUrl, { waitUntil: "networkidle" });
      const scan = await new AxeBuilder({ page })
        .withTags(["wcag2a", "wcag2aa", "wcag21a", "wcag21aa", "wcag22aa"])
        .analyze();

      axeResults[`w${width}`] = {
        violationCount: scan.violations.length,
        violations: scan.violations.map((v) => ({
          id: v.id,
          impact: v.impact,
          description: v.description,
          nodes: v.nodes.length,
          targets: v.nodes.map((n) => ({
            target: n.target,
            failureSummary: n.failureSummary,
          })),
        })),
      };
    }

    const report = {
      passName,
      timestamp: new Date().toISOString(),
      viewports: viewportResults,
      interactions: {
        mobileMenuExpanded: mobileMenuExpanded === "true" && navVisible,
        mobileMenuClosedOnEscape: mobileMenuAfterEsc === "false",
        formRejectsEmptyWithAriaInvalid:
          invalidNameAttr === "true" && Boolean(nameErrorText),
        formSubmitsLocally:
          formFeedbackVisible && Boolean(formFeedbackText?.includes("piloto fictício")),
      },
      axe: axeResults,
      consoleErrors,
      pageErrors,
      failedRequests,
    };

    fs.writeFileSync(
      path.join(outDir, "inspection-report.json"),
      JSON.stringify(report, null, 2),
      "utf8",
    );

    console.log(JSON.stringify(report, null, 2));

    const hasOverflow = viewportResults.some((r) => r.horizontalOverflowPx > 0);
    const hasCriticalOrSerious = Object.values(axeResults).some((a) =>
      a.violations.some((v) => v.impact === "critical" || v.impact === "serious"),
    );

    if (
      hasOverflow ||
      hasCriticalOrSerious ||
      consoleErrors.length > 0 ||
      pageErrors.length > 0 ||
      failedRequests.length > 0
    ) {
      process.exitCode = 1;
    }
  } finally {
    if (browser) {
      await browser.close();
    }
    await new Promise((resolve) => server.close(resolve));
  }
}

runInspection().catch((error) => {
  console.error(error);
  process.exit(1);
});
