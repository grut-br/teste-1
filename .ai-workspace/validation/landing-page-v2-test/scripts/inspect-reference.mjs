import fs from "node:fs";
import path from "node:path";
import { chromium } from "playwright";

const TARGET_URL = "https://fabricadelowticket.com/aulao/";
const OUT_DIR = path.resolve(
  ".ai-workspace/validation/landing-page-v2-test/evidences/reference"
);

function detectAntiBot(title, bodyText, html) {
  const combined = `${title}\n${bodyText.slice(0, 1200)}`.toLowerCase();
  const patterns = [
    /just a moment\.\.\./,
    /verify you are human/,
    /checking your browser before accessing/,
    /attention required! \| cloudflare/,
    /enable javascript and cookies to continue/,
    /cf-turnstile/,
    /g-recaptcha/,
    /hcaptcha/,
  ];
  const matched = patterns.filter((re) => re.test(combined));
  const hasStrongGate =
    /just a moment|verify you are human|checking your browser|attention required! \| cloudflare/.test(
      combined
    );
  const hasCaptchaIframe =
    /challenges\.cloudflare\.com\/turnstile|google\.com\/recaptcha|hcaptcha\.com/.test(
      html
    ) && bodyText.trim().length < 400;
  return {
    blocked: hasStrongGate || hasCaptchaIframe,
    hints: matched.map((re) => re.source),
  };
}

async function autoScroll(page) {
  await page.evaluate(async () => {
    const distance = 600;
    const delay = 180;
    const maxScroll = Math.max(document.body.scrollHeight, 1200);
    for (let y = 0; y <= maxScroll; y += distance) {
      window.scrollTo(0, y);
      await new Promise((r) => setTimeout(r, delay));
    }
    window.scrollTo(0, document.body.scrollHeight);
    await new Promise((r) => setTimeout(r, 400));
    window.scrollTo(0, 0);
    await new Promise((r) => setTimeout(r, 400));
  });
}

async function extractAudit(page) {
  return page.evaluate(() => {
    const pickStyle = (el) => {
      if (!el) return null;
      const cs = window.getComputedStyle(el);
      const rect = el.getBoundingClientRect();
      return {
        tag: el.tagName.toLowerCase(),
        className: (el.className || "").toString().slice(0, 160),
        text: (el.textContent || "").trim().replace(/\s+/g, " ").slice(0, 200),
        rect: {
          x: Math.round(rect.x),
          y: Math.round(rect.y + window.scrollY),
          w: Math.round(rect.width),
          h: Math.round(rect.height),
        },
        fontFamily: cs.fontFamily,
        fontSize: cs.fontSize,
        fontWeight: cs.fontWeight,
        lineHeight: cs.lineHeight,
        letterSpacing: cs.letterSpacing,
        textTransform: cs.textTransform,
        color: cs.color,
        backgroundColor: cs.backgroundColor,
        backgroundImage: cs.backgroundImage !== "none" ? cs.backgroundImage.slice(0, 260) : "none",
        border: cs.border !== "0px none rgb(0, 0, 0)" ? cs.border : "",
        borderRadius: cs.borderRadius,
        padding: cs.padding,
        margin: cs.margin,
        boxShadow: cs.boxShadow !== "none" ? cs.boxShadow.slice(0, 260) : "none",
        maxWidth: cs.maxWidth,
        backdropFilter: cs.backdropFilter !== "none" ? cs.backdropFilter : "",
      };
    };

    const fontsLoaded = Array.from(document.fonts)
      .filter((f) => f.status === "loaded")
      .map((f) => `${f.family} (${f.weight} ${f.style})`);

    const fontLinks = Array.from(
      document.querySelectorAll('link[rel="stylesheet"], link[rel="preconnect"]')
    )
      .map((l) => l.getAttribute("href"))
      .filter((h) => h && /font|googleapis|gstatic|typekit|elementor/i.test(h));

    const headings = Array.from(
      document.querySelectorAll("h1, h2, h3, h4, h5, h6")
    ).map((h) => pickStyle(h));

    const buttons = Array.from(
      document.querySelectorAll("button, a.elementor-button, input[type='submit'], [role='button']")
    )
      .slice(0, 30)
      .map((b) => ({
        ...pickStyle(b),
        href: b.getAttribute("href") || "",
        type: b.getAttribute("type") || "",
      }));

    const forms = Array.from(document.querySelectorAll("form")).map((form) => {
      const fields = Array.from(
        form.querySelectorAll("input, select, textarea, button")
      ).map((f) => ({
        tag: f.tagName.toLowerCase(),
        type: f.getAttribute("type") || "",
        name: f.getAttribute("name") || "",
        id: f.getAttribute("id") || "",
        placeholder: f.getAttribute("placeholder") || "",
        required: f.hasAttribute("required"),
        pattern: f.getAttribute("pattern") || "",
        ariaLabel: f.getAttribute("aria-label") || "",
        labelText: f.id
          ? (
              document.querySelector(`label[for="${CSS.escape(f.id)}"]`)
                ?.textContent || ""
            ).trim()
          : "",
        text: (f.textContent || "").trim().replace(/\s+/g, " ").slice(0, 120),
        styles: pickStyle(f),
      }));
      return {
        id: form.id || "",
        className: (form.className || "").toString().slice(0, 160),
        action: form.getAttribute("action") || "",
        method: form.getAttribute("method") || "",
        rect: pickStyle(form)?.rect || null,
        fields,
      };
    });

    const images = Array.from(document.querySelectorAll("img")).map((img) => {
      const rect = img.getBoundingClientRect();
      return {
        src: img.currentSrc || img.getAttribute("src") || "",
        alt: img.getAttribute("alt") || "",
        naturalWidth: img.naturalWidth,
        naturalHeight: img.naturalHeight,
        renderedWidth: Math.round(rect.width),
        renderedHeight: Math.round(rect.height),
        y: Math.round(rect.y + window.scrollY),
        loading: img.getAttribute("loading") || "",
      };
    });

    const bgImages = [];
    const seenBg = new Set();
    for (const el of document.querySelectorAll("section, div, header, footer, main")) {
      const cs = window.getComputedStyle(el);
      if (cs.backgroundImage && cs.backgroundImage.includes("url(")) {
        const key = `${el.tagName}:${cs.backgroundImage.slice(0, 220)}`;
        if (!seenBg.has(key)) {
          seenBg.add(key);
          const rect = el.getBoundingClientRect();
          bgImages.push({
            tag: el.tagName.toLowerCase(),
            className: (el.className || "").toString().slice(0, 120),
            backgroundImage: cs.backgroundImage.slice(0, 320),
            backgroundSize: cs.backgroundSize,
            backgroundPosition: cs.backgroundPosition,
            y: Math.round(rect.y + window.scrollY),
            h: Math.round(rect.height),
          });
        }
      }
    }

    const fixedOrSticky = [];
    for (const el of document.querySelectorAll("*")) {
      const cs = window.getComputedStyle(el);
      if (cs.position === "fixed" || cs.position === "sticky") {
        const rect = el.getBoundingClientRect();
        if (rect.width > 0 && rect.height > 0) {
          fixedOrSticky.push({
            tag: el.tagName.toLowerCase(),
            position: cs.position,
            className: (el.className || "").toString().slice(0, 140),
            zIndex: cs.zIndex,
            rect: {
              x: Math.round(rect.x),
              y: Math.round(rect.y),
              w: Math.round(rect.width),
              h: Math.round(rect.height),
            },
            text: (el.textContent || "").trim().replace(/\s+/g, " ").slice(0, 160),
          });
        }
      }
    }

    const animations = [];
    for (const el of document.querySelectorAll("*")) {
      const cs = window.getComputedStyle(el);
      if (cs.animationName && cs.animationName !== "none") {
        animations.push({
          tag: el.tagName.toLowerCase(),
          className: (el.className || "").toString().slice(0, 120),
          animationName: cs.animationName,
          animationDuration: cs.animationDuration,
          animationIterationCount: cs.animationIterationCount,
          animationDirection: cs.animationDirection,
          transform: cs.transform !== "none" ? cs.transform : "",
          text: (el.textContent || "").trim().replace(/\s+/g, " ").slice(0, 180),
        });
      }
    }

    const keyframes = [];
    for (const sheet of Array.from(document.styleSheets)) {
      try {
        for (const rule of Array.from(sheet.cssRules || [])) {
          if (rule.type === CSSRule.KEYFRAMES_RULE) {
            keyframes.push({
              name: rule.name,
              cssText: rule.cssText.slice(0, 500),
            });
          }
        }
      } catch {
        // Cross-origin stylesheet ignored safely
      }
    }

    const sections = [];
    const topContainers = document.querySelectorAll(
      "main > section, [data-elementor-type='wp-page'] > div, [data-elementor-type='wp-page'] > section, body > section, body > header, body > footer"
    );
    const sectionNodes =
      topContainers.length > 0
        ? Array.from(topContainers)
        : Array.from(document.querySelectorAll("section"));

    for (const sec of sectionNodes) {
      const rect = sec.getBoundingClientRect();
      if (rect.height < 10) continue;
      const cs = window.getComputedStyle(sec);
      sections.push({
        id: sec.id || sec.getAttribute("data-id") || "",
        tag: sec.tagName.toLowerCase(),
        className: (sec.className || "").toString().slice(0, 160),
        y: Math.round(rect.y + window.scrollY),
        w: Math.round(rect.width),
        h: Math.round(rect.height),
        backgroundColor: cs.backgroundColor,
        backgroundImage: cs.backgroundImage !== "none" ? cs.backgroundImage.slice(0, 260) : "none",
        padding: cs.padding,
        text: (sec.innerText || "").trim().replace(/\n{3,}/g, "\n\n").slice(0, 2400),
      });
    }

    const colorCounts = new Map();
    const bgCounts = new Map();
    const maxWidthCounts = new Map();
    for (const el of document.querySelectorAll("*")) {
      const cs = window.getComputedStyle(el);
      if (cs.color) {
        colorCounts.set(cs.color, (colorCounts.get(cs.color) || 0) + 1);
      }
      if (cs.backgroundColor && cs.backgroundColor !== "rgba(0, 0, 0, 0)") {
        bgCounts.set(
          cs.backgroundColor,
          (bgCounts.get(cs.backgroundColor) || 0) + 1
        );
      }
      if (cs.maxWidth && cs.maxWidth !== "none" && cs.maxWidth !== "100%") {
        maxWidthCounts.set(
          cs.maxWidth,
          (maxWidthCounts.get(cs.maxWidth) || 0) + 1
        );
      }
    }

    const topEntries = (map, limit = 18) =>
      Array.from(map.entries())
        .sort((a, b) => b[1] - a[1])
        .slice(0, limit)
        .map(([value, count]) => ({ value, count }));

    return {
      url: window.location.href,
      title: document.title,
      viewport: { w: window.innerWidth, h: window.innerHeight },
      scrollHeight: document.body.scrollHeight,
      scrollWidth: document.documentElement.scrollWidth,
      meta: {
        description:
          document
            .querySelector('meta[name="description"]')
            ?.getAttribute("content") || "",
        ogTitle:
          document
            .querySelector('meta[property="og:title"]')
            ?.getAttribute("content") || "",
        ogImage:
          document
            .querySelector('meta[property="og:image"]')
            ?.getAttribute("content") || "",
        themeColor:
          document
            .querySelector('meta[name="theme-color"]')
            ?.getAttribute("content") || "",
      },
      bodyStyle: pickStyle(document.body),
      fontsLoaded: Array.from(new Set(fontsLoaded)),
      fontLinks,
      palette: {
        topColors: topEntries(colorCounts, 20),
        topBackgrounds: topEntries(bgCounts, 20),
        topMaxWidths: topEntries(maxWidthCounts, 12),
      },
      headings,
      buttons,
      forms,
      images,
      bgImages,
      fixedOrSticky,
      animations: animations.slice(0, 30),
      keyframes: keyframes.slice(0, 30),
      sections,
      fullBodyText: (document.body.innerText || "").trim(),
      links: Array.from(document.querySelectorAll("a[href]"))
        .slice(0, 40)
        .map((a) => ({
          text: (a.textContent || "").trim().replace(/\s+/g, " ").slice(0, 100),
          href: a.getAttribute("href") || "",
        })),
      svgs: document.querySelectorAll("svg").length,
      iframes: Array.from(document.querySelectorAll("iframe")).map((f) => ({
        src: f.getAttribute("src") || "",
        title: f.getAttribute("title") || "",
      })),
    };
  });
}

async function main() {
  fs.mkdirSync(OUT_DIR, { recursive: true });
  const browser = await chromium.launch({
    channel: "chrome",
    headless: true,
  });

  const consoleErrors = [];
  const failedRequests = [];

  try {
    const desktopCtx = await browser.newContext({
      viewport: { width: 1440, height: 900 },
      locale: "pt-BR",
      userAgent:
        "Mozilla/5.0 (Windows NT 10.0; Win64; x64) AppleWebKit/537.36 (KHTML, like Gecko) Chrome/131.0.0.0 Safari/537.36",
    });
    const page = await desktopCtx.newPage();

    page.on("console", (msg) => {
      if (msg.type() === "error") consoleErrors.push(msg.text());
    });
    page.on("requestfailed", (req) => {
      failedRequests.push({
        url: req.url(),
        reason: req.failure()?.errorText || "unknown",
      });
    });

    const response = await page.goto(TARGET_URL, {
      waitUntil: "domcontentloaded",
      timeout: 45000,
    });
    const status = response ? response.status() : 0;
    await page.waitForLoadState("networkidle", { timeout: 15000 }).catch(() => {});
    await page.waitForTimeout(1500);

    const title = await page.title();
    const bodyText = await page.evaluate(() => document.body?.innerText || "");
    const html = await page.content();
    const gate = detectAntiBot(title, bodyText, html);

    if (status >= 400 || gate.blocked) {
      const blockedReport = {
        status: "BLOCKED",
        httpStatus: status,
        title,
        gate,
        bodySnippet: bodyText.slice(0, 600),
      };
      fs.writeFileSync(
        path.join(OUT_DIR, "reference-audit.json"),
        JSON.stringify(blockedReport, null, 2)
      );
      console.error("BLOCKED:", JSON.stringify(blockedReport, null, 2));
      process.exitCode = 2;
      return;
    }

    // First fold capture
    await page.screenshot({
      path: path.join(OUT_DIR, "ref-desktop-1440-fold.png"),
      fullPage: false,
    });

    // Scroll to trigger lazy images and animations
    await autoScroll(page);
    await page.waitForLoadState("networkidle", { timeout: 10000 }).catch(() => {});
    await page.waitForTimeout(800);

    const desktopAudit = await extractAudit(page);

    // Full page capture
    await page.screenshot({
      path: path.join(OUT_DIR, "ref-desktop-1440-full.png"),
      fullPage: true,
    });

    // Sectional captures every 820px
    const totalH = desktopAudit.scrollHeight;
    const step = 820;
    const maxShots = 14;
    let shotIndex = 1;
    for (let y = 0; y < totalH && shotIndex <= maxShots; y += step) {
      await page.evaluate((pos) => window.scrollTo(0, pos), y);
      await page.waitForTimeout(350);
      await page.screenshot({
        path: path.join(OUT_DIR, `ref-desktop-scroll-${shotIndex}.png`),
        fullPage: false,
      });
      shotIndex += 1;
    }

    await desktopCtx.close();

    // Mobile 390x844 inspection
    const mobileCtx = await browser.newContext({
      viewport: { width: 390, height: 844 },
      locale: "pt-BR",
      isMobile: true,
      hasTouch: true,
      userAgent:
        "Mozilla/5.0 (iPhone; CPU iPhone OS 17_0 like Mac OS X) AppleWebKit/605.1.15 (KHTML, like Gecko) Version/17.0 Mobile/15E148 Safari/604.1",
    });
    const mPage = await mobileCtx.newPage();
    await mPage.goto(TARGET_URL, {
      waitUntil: "domcontentloaded",
      timeout: 45000,
    });
    await mPage.waitForLoadState("networkidle", { timeout: 15000 }).catch(() => {});
    await mPage.waitForTimeout(1500);

    await mPage.screenshot({
      path: path.join(OUT_DIR, "ref-mobile-390-fold.png"),
      fullPage: false,
    });

    await autoScroll(mPage);
    await mPage.waitForTimeout(600);
    const mobileAudit = await extractAudit(mPage);

    await mPage.screenshot({
      path: path.join(OUT_DIR, "ref-mobile-390-full.png"),
      fullPage: true,
    });
    await mobileCtx.close();

    const finalAudit = {
      status: "OK",
      httpStatus: status,
      inspectedAt: new Date().toISOString(),
      consoleErrors,
      failedRequests,
      desktopShotsCount: shotIndex - 1,
      desktop: desktopAudit,
      mobile: {
        viewport: mobileAudit.viewport,
        scrollHeight: mobileAudit.scrollHeight,
        scrollWidth: mobileAudit.scrollWidth,
        bodyStyle: mobileAudit.bodyStyle,
        headings: mobileAudit.headings.slice(0, 18),
        buttons: mobileAudit.buttons.slice(0, 12),
        formsCount: mobileAudit.forms.length,
        fixedOrSticky: mobileAudit.fixedOrSticky,
      },
    };

    fs.writeFileSync(
      path.join(OUT_DIR, "reference-audit.json"),
      JSON.stringify(finalAudit, null, 2)
    );

    console.log(
      JSON.stringify(
        {
          status: "OK",
          httpStatus: status,
          title: desktopAudit.title,
          desktopScrollHeight: desktopAudit.scrollHeight,
          desktopScrollWidth: desktopAudit.scrollWidth,
          mobileScrollHeight: mobileAudit.scrollHeight,
          mobileScrollWidth: mobileAudit.scrollWidth,
          desktopShots: shotIndex - 1,
          forms: desktopAudit.forms.length,
          images: desktopAudit.images.length,
          bgImages: desktopAudit.bgImages.length,
          fontsLoaded: desktopAudit.fontsLoaded,
          consoleErrorsCount: consoleErrors.length,
          failedRequestsCount: failedRequests.length,
        },
        null,
        2
      )
    );
  } finally {
    await browser.close();
  }
}

main().catch((err) => {
  console.error("INSPECT_ERROR:", err?.message || err);
  process.exit(1);
});
