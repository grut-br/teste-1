import fs from "node:fs";
import http from "node:http";
import path from "node:path";
import AxeBuilder from "@axe-core/playwright";
import { chromium } from "playwright";

const PASS_NAME = process.argv[2] || "pass-2";
const ROOT_DIR = path.resolve(".ai-workspace/validation/landing-page-v2-test");
const OUT_DIR = path.join(ROOT_DIR, "evidences", PASS_NAME);

const MIME = {
  ".html": "text/html; charset=utf-8",
  ".css": "text/css; charset=utf-8",
  ".js": "application/javascript; charset=utf-8",
  ".mjs": "application/javascript; charset=utf-8",
  ".svg": "image/svg+xml",
  ".png": "image/png",
  ".jpg": "image/jpeg",
  ".jpeg": "image/jpeg",
  ".webp": "image/webp",
  ".json": "application/json; charset=utf-8",
};

const VIEWPORTS = [
  { width: 320, height: 640, name: "320" },
  { width: 375, height: 812, name: "375" },
  { width: 390, height: 844, name: "390" },
  { width: 768, height: 1024, name: "768" },
  { width: 1024, height: 768, name: "1024" },
  { width: 1440, height: 900, name: "1440" },
];

function createStaticServer() {
  return http.createServer((req, res) => {
    const reqUrl = new URL(req.url || "/", "http://127.0.0.1");
    let relPath = decodeURIComponent(reqUrl.pathname);
    if (relPath === "/") relPath = "/index.html";
    const filePath = path.resolve(ROOT_DIR, `.${relPath}`);
    if (!filePath.startsWith(ROOT_DIR)) {
      res.writeHead(403);
      res.end("Forbidden");
      return;
    }
    fs.readFile(filePath, (err, content) => {
      if (err) {
        res.writeHead(404);
        res.end("Not Found");
        return;
      }
      const ext = path.extname(filePath).toLowerCase();
      res.writeHead(200, { "Content-Type": MIME[ext] || "application/octet-stream" });
      res.end(content);
    });
  });
}

function rectsOverlap(a, b) {
  if (!a || !b) return false;
  return !(
    a.right <= b.left ||
    a.left >= b.right ||
    a.bottom <= b.top ||
    a.top >= b.bottom
  );
}

async function run() {
  fs.mkdirSync(OUT_DIR, { recursive: true });
  const server = createStaticServer();
  await new Promise((resolve, reject) => {
    server.once("error", reject);
    server.listen(0, "127.0.0.1", resolve);
  });

  const addr = server.address();
  const baseUrl = `http://127.0.0.1:${addr.port}/`;
  const browser = await chromium.launch({ channel: "chrome", headless: true });

  const consoleErrors = [];
  const pageErrors = [];
  const badResponses = [];
  const failedRequests = [];
  const externalRequests = [];
  const viewportResults = [];

  try {
    for (const vp of VIEWPORTS) {
      const ctx = await browser.newContext({
        viewport: { width: vp.width, height: vp.height },
        locale: "pt-BR",
      });
      const page = await ctx.newPage();

      page.on("console", (msg) => {
        if (msg.type() === "error") consoleErrors.push(`[${vp.name}] ${msg.text()}`);
      });
      page.on("pageerror", (err) => {
        pageErrors.push(`[${vp.name}] ${err.message}`);
      });
      page.on("requestfailed", (req) => {
        failedRequests.push({
          vp: vp.name,
          url: req.url(),
          reason: req.failure()?.errorText || "unknown",
        });
      });
      page.on("response", (res) => {
        const url = res.url();
        if (res.status() >= 400) {
          badResponses.push(`[${vp.name}] ${res.status()} ${url}`);
        }
        if (!url.startsWith(baseUrl) && !url.startsWith("data:")) {
          externalRequests.push({ vp: vp.name, url, status: res.status() });
        }
      });

      await page.goto(baseUrl, { waitUntil: "networkidle", timeout: 30000 });
      await page.evaluate(() => document.fonts?.ready);
      await page.evaluate(() => window.scrollTo({ top: 0, behavior: "instant" }));
      await page.waitForTimeout(350);

      // Capture clean first-fold before scrolling
      await page.screenshot({
        path: path.join(OUT_DIR, `viewport-${vp.name}.png`),
        fullPage: false,
      });

      // Scroll through page with instant jumps to trigger lazy images and reveal fallback
      await page.evaluate(async () => {
        document.querySelectorAll('img[loading="lazy"]').forEach((img) => {
          img.loading = "eager";
        });
        for (let y = 0; y <= document.body.scrollHeight; y += 500) {
          window.scrollTo({ top: y, behavior: "instant" });
          await new Promise((r) => setTimeout(r, 70));
        }
        document.querySelectorAll(".reveal").forEach((el) => el.classList.add("is-visible"));
        window.scrollTo({ top: 0, behavior: "instant" });
        await new Promise((r) => setTimeout(r, 250));
      });

      if (vp.name === "1440" || vp.name === "390") {
        await page.screenshot({
          path: path.join(OUT_DIR, `fullpage-${vp.name}.png`),
          fullPage: true,
        });
      }

      if (vp.name === "1440") {
        const totalH = await page.evaluate(() => document.body.scrollHeight);
        let shotIdx = 1;
        for (let y = 820; y < totalH && shotIdx <= 7; y += 820) {
          await page.evaluate((pos) => window.scrollTo({ top: pos, behavior: "instant" }), y);
          await page.waitForTimeout(220);
          await page.screenshot({
            path: path.join(OUT_DIR, `section-1440-${shotIdx}.png`),
            fullPage: false,
          });
          shotIdx += 1;
        }
        await page.evaluate(() => window.scrollTo({ top: 0, behavior: "instant" }));
        await page.waitForTimeout(200);
      }

      const metrics = await page.evaluate(() => {
        const overflow = document.documentElement.scrollWidth > window.innerWidth;
        const imgs = Array.from(document.querySelectorAll("img")).map((img) => ({
          src: img.getAttribute("src"),
          complete: img.complete,
          naturalWidth: img.naturalWidth,
          naturalHeight: img.naturalHeight,
        }));
        const h1 = document.querySelector("h1");
        const h1Style = h1 ? getComputedStyle(h1) : null;
        const highlight = document.querySelector(".hero__highlight");
        let highlightLines = 0;
        if (highlight) {
          const range = document.createRange();
          range.selectNodeContents(highlight);
          highlightLines = new Set(
            Array.from(range.getClientRects())
              .filter((r) => r.width > 1 && r.height > 1)
              .map((r) => Math.round(r.top))
          ).size;
        }
        const audioBtn = document.getElementById("audio-toggle");
        const formCard = document.getElementById("form-hero-wrap");
        const audioRect = audioBtn ? audioBtn.getBoundingClientRect().toJSON() : null;
        const formCardRect = formCard ? formCard.getBoundingClientRect().toJSON() : null;
        const ddi = document.getElementById("hero-ddi");
        const ddiRect = ddi ? ddi.getBoundingClientRect().toJSON() : null;
        const ddiSelectedText = ddi ? ddi.options[ddi.selectedIndex]?.text || "" : "";
        const hiddenReveals = Array.from(document.querySelectorAll(".reveal")).filter(
          (el) => parseFloat(getComputedStyle(el).opacity) < 0.9
        ).length;
        return {
          innerWidth: window.innerWidth,
          scrollWidth: document.documentElement.scrollWidth,
          scrollHeight: document.body.scrollHeight,
          overflow,
          h1Font: h1Style?.fontFamily || "",
          h1Size: h1Style?.fontSize || "",
          highlightLines,
          hiddenReveals,
          fontsLoaded: Array.from(document.fonts)
            .filter((f) => f.status === "loaded")
            .map((f) => `${f.family} (${f.weight})`),
          images: imgs,
          brokenImages: imgs.filter((i) => !i.complete || i.naturalWidth === 0).length,
          audioRect,
          formCardRect,
          ddiWidth: ddiRect ? Math.round(ddiRect.width) : 0,
          ddiSelectedText,
        };
      });

      const audioOverlapsHeroFormCard = rectsOverlap(metrics.audioRect, metrics.formCardRect);

      const axe = await new AxeBuilder({ page })
        .withTags(["wcag2a", "wcag2aa", "wcag21a", "wcag21aa", "wcag22aa"])
        .analyze();
      const axeSummary = {
        totalViolations: axe.violations.length,
        violations: axe.violations.map((v) => ({
          id: v.id,
          impact: v.impact,
          help: v.help,
          nodes: v.nodes.length,
          targets: v.nodes.slice(0, 4).map((n) => n.target.join(" ")),
        })),
      };

      viewportResults.push({
        viewport: `${vp.width}x${vp.height}`,
        ...metrics,
        audioOverlapsHeroFormCard,
        axeSummary,
      });

      await ctx.close();
    }

    // Functional interactive tests on 1440x900
    const fnCtx = await browser.newContext({
      viewport: { width: 1440, height: 900 },
      locale: "pt-BR",
    });
    const fnPage = await fnCtx.newPage();
    const formNetworkCalls = [];
    fnPage.on("request", (req) => {
      const url = req.url();
      if (
        !url.startsWith(baseUrl) &&
        !url.includes("fonts.googleapis") &&
        !url.includes("fonts.gstatic")
      ) {
        formNetworkCalls.push(url);
      }
    });

    await fnPage.goto(baseUrl, { waitUntil: "networkidle" });
    await fnPage.evaluate(() => window.scrollTo({ top: 0, behavior: "instant" }));
    await fnPage.waitForTimeout(250);

    // 1. Empty hero form validation
    await fnPage.click('#form-hero button[type="submit"]');
    const heroNameInvalid = await fnPage.getAttribute("#hero-nome", "aria-invalid");
    const heroNameError = await fnPage.textContent("#hero-nome-error");

    // 2. Mask + simulated error email
    await fnPage.fill("#hero-nome", "Maria");
    await fnPage.fill("#hero-email", "erro@exemplo.local");
    await fnPage.fill("#hero-whatsapp", "11987654321");
    const maskedPhone = await fnPage.inputValue("#hero-whatsapp");
    await fnPage.click('#form-hero button[type="submit"]');
    await fnPage.waitForSelector("#hero-form-alert:not([hidden])", { timeout: 3000 });
    const simulatedAlertText = await fnPage.textContent("#hero-form-alert");
    await fnPage.evaluate(() =>
      document.getElementById("form-hero-wrap")?.scrollIntoView({ behavior: "instant", block: "center" })
    );
    await fnPage.screenshot({
      path: path.join(OUT_DIR, "form-error-state.png"),
      fullPage: false,
    });

    // 3. Loading + Success + verify form hidden + axe on success state
    await fnPage.fill("#hero-email", "maria.teste@exemplo.local");
    await fnPage.click('#form-hero button[type="submit"]');
    await fnPage.waitForTimeout(120);
    const loadingDuringSubmit = await fnPage.evaluate(() =>
      document.querySelector('#form-hero button[type="submit"]')?.classList.contains("is-loading")
    );
    await fnPage.waitForSelector("#hero-success:not([hidden])", { timeout: 3000 });
    const heroFormHiddenDisplay = await fnPage.evaluate(
      () => getComputedStyle(document.getElementById("form-hero")).display
    );
    const successText = await fnPage.textContent("#hero-success [data-success-summary]");
    const successFocused = await fnPage.evaluate(
      () => document.activeElement?.id === "hero-success"
    );
    await fnPage.screenshot({
      path: path.join(OUT_DIR, "form-success-state.png"),
      fullPage: false,
    });
    const axeSuccess = await new AxeBuilder({ page: fnPage })
      .withTags(["wcag2a", "wcag2aa", "wcag21a", "wcag21aa", "wcag22aa"])
      .analyze();

    // 4. Reset hero form
    await fnPage.click('#hero-success [data-reset-form="form-hero"]');
    const heroFormVisibleAfterReset = await fnPage.evaluate(
      () => getComputedStyle(document.getElementById("form-hero")).display !== "none"
    );

    // 5. Final CTA form test
    await fnPage.evaluate(() =>
      document.getElementById("form-final-wrap")?.scrollIntoView({ behavior: "instant", block: "center" })
    );
    await fnPage.fill("#final-nome", "Lucas");
    await fnPage.fill("#final-email", "lucas.teste@exemplo.local");
    await fnPage.fill("#final-whatsapp", "21999887766");
    await fnPage.click('#form-final button[type="submit"]');
    await fnPage.waitForSelector("#final-success:not([hidden])", { timeout: 3000 });
    const finalFormHiddenDisplay = await fnPage.evaluate(
      () => getComputedStyle(document.getElementById("form-final")).display
    );

    // 6. Comparison slider
    await fnPage.evaluate(() => {
      document.getElementById("compare-card")?.scrollIntoView({ behavior: "instant", block: "center" });
    });
    await fnPage.fill("#compare-slider", "78");
    const counterAfterSlide = await fnPage.textContent("#compare-counter");

    // 7. Carousel + Modal + Focus trap + axe on modal
    await fnPage.evaluate(() => {
      document.querySelector(".proof")?.scrollIntoView({ behavior: "instant", block: "center" });
    });
    await fnPage.click("#carousel-next");
    await fnPage.waitForTimeout(250);
    await fnPage.click('[data-proof-index="0"]');
    await fnPage.waitForSelector("#proof-modal:not([hidden])", { timeout: 2000 });
    await fnPage.keyboard.press("Tab");
    const focusTrappedInsideModal = await fnPage.evaluate(
      () => document.getElementById("proof-modal")?.contains(document.activeElement) === true
    );
    const axeModal = await new AxeBuilder({ page: fnPage })
      .withTags(["wcag2a", "wcag2aa", "wcag21a", "wcag21aa", "wcag22aa"])
      .analyze();
    await fnPage.screenshot({
      path: path.join(OUT_DIR, "modal-open.png"),
      fullPage: false,
    });
    await fnPage.keyboard.press("Escape");
    const modalClosedAfterEsc = await fnPage.evaluate(
      () => document.getElementById("proof-modal")?.hidden === true
    );

    // 8. Audio toggle
    await fnPage.click("#audio-toggle");
    const audioPressed = await fnPage.getAttribute("#audio-toggle", "aria-pressed");

    await fnCtx.close();

    // 9. Reduced motion check
    const rmCtx = await browser.newContext({
      viewport: { width: 1440, height: 900 },
      reducedMotion: "reduce",
    });
    const rmPage = await rmCtx.newPage();
    await rmPage.goto(baseUrl, { waitUntil: "networkidle" });
    const reducedMotionHiddenElements = await rmPage.evaluate(() => {
      return Array.from(document.querySelectorAll(".reveal")).filter(
        (el) => parseFloat(getComputedStyle(el).opacity) < 0.9
      ).length;
    });
    await rmCtx.close();

    const report = {
      pass: PASS_NAME,
      inspectedAt: new Date().toISOString(),
      consoleErrors,
      pageErrors,
      badResponses,
      failedRequests,
      externalRequestsCount: externalRequests.length,
      externalOrigins: Array.from(
        new Set(externalRequests.map((r) => new URL(r.url).origin))
      ),
      formNetworkCalls,
      viewports: viewportResults,
      axeStates: {
        successViolations: axeSuccess.violations.length,
        modalViolations: axeModal.violations.length,
      },
      interactions: {
        heroNameInvalid,
        heroNameError,
        maskedPhone,
        simulatedAlertText,
        loadingDuringSubmit,
        heroFormHiddenDisplay,
        successText,
        successFocused,
        heroFormVisibleAfterReset,
        finalFormHiddenDisplay,
        counterAfterSlide,
        focusTrappedInsideModal,
        modalClosedAfterEsc,
        audioPressed,
        reducedMotionHiddenElements,
      },
    };

    fs.writeFileSync(
      path.join(OUT_DIR, "qa-report.json"),
      JSON.stringify(report, null, 2)
    );
    console.log(
      JSON.stringify(
        {
          pass: PASS_NAME,
          consoleErrors: consoleErrors.length,
          failedRequestsCount: failedRequests.length,
          failedRequestOrigins: Array.from(
            new Set(failedRequests.map((r) => new URL(r.url).origin))
          ),
          pageErrors: pageErrors.length,
          badResponses: badResponses.length,
          formNetworkCalls: formNetworkCalls.length,
          overflows: viewportResults.filter((v) => v.overflow).map((v) => v.viewport),
          brokenImages: viewportResults.reduce((sum, v) => sum + v.brokenImages, 0),
          hiddenRevealsTotal: viewportResults.reduce((sum, v) => sum + v.hiddenReveals, 0),
          audioOverlapsFormCard: viewportResults
            .filter((v) => v.audioOverlapsHeroFormCard)
            .map((v) => v.viewport),
          axeViolations: viewportResults.map((v) => ({
            vp: v.viewport,
            total: v.axeSummary.totalViolations,
            ids: v.axeSummary.violations.map((x) => `${x.id}(${x.impact})`),
          })),
          axeStates: report.axeStates,
          interactions: report.interactions,
        },
        null,
        2
      )
    );
  } finally {
    await browser.close();
    server.close();
  }
}

run().catch((err) => {
  console.error("QA_ERROR:", err?.message || err);
  process.exit(1);
});
