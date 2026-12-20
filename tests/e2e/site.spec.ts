import { expect, test } from "@playwright/test";

const VIEWPORTS = [
  { name: "desktop-1440", width: 1440, height: 900 },
  { name: "tablet-768", width: 768, height: 1024 },
  { name: "mobile-375", width: 375, height: 812 },
  { name: "mobile-compact-320", width: 320, height: 568 },
] as const;

test.describe("Validação E2E e Responsiva — WEB TEMPLATE", () => {
  for (const vp of VIEWPORTS) {
    test(`Rota inicial (/) sem erros de console ou overflow horizontal em ${vp.name} (${vp.width}px)`, async ({ page }) => {
      const pageErrors: string[] = [];
      const consoleErrors: string[] = [];

      page.on("pageerror", (err) => {
        pageErrors.push(err.message);
      });
      page.on("console", (msg) => {
        if (msg.type() === "error" && !msg.text().includes("favicon.ico") && !msg.text().includes("404 (Not Found)")) {
          consoleErrors.push(msg.text());
        }
      });

      await page.setViewportSize({ width: vp.width, height: vp.height });
      const response = await page.goto("/");
      expect(response?.status()).toBe(200);

      await expect(page.getByRole("heading", { level: 1 })).toContainText(
        "Uma base que muda de voz sem perder clareza."
      );
      await expect(page.getByRole("button", { name: "Explorar a base" })).toBeVisible();

      const hasHorizontalOverflow = await page.evaluate(() => {
        return document.documentElement.scrollWidth > window.innerWidth;
      });
      expect(hasHorizontalOverflow).toBe(false);
      expect(pageErrors).toEqual([]);
      expect(consoleErrors).toEqual([]);
    });
  }

  test("Showcase de componentes (/components): Menu mobile, Hero, CTAs, FAQ e Links", async ({ page }) => {
    await page.setViewportSize({ width: 375, height: 812 });
    await page.goto("/components");

    // Hero e CTAs
    await expect(
      page.getByRole("heading", { level: 1, name: /Estruturas que deixam espaço/i })
    ).toBeVisible();
    await expect(page.getByRole("link", { name: "Ver as seções" })).toHaveAttribute(
      "href",
      "#sections"
    );

    // Menu mobile (aria-expanded)
    const menuToggle = page.locator("header button[aria-expanded]");
    await expect(menuToggle).toBeVisible();
    await expect(menuToggle).toHaveAttribute("aria-expanded", "false");
    await menuToggle.click();
    await expect(menuToggle).toHaveAttribute("aria-expanded", "true");

    // FAQ interativo (<details>)
    const faqSummary = page.locator("summary", {
      hasText: "Posso usar a seção sem imagem?",
    });
    await faqSummary.scrollIntoViewIfNeeded();
    await faqSummary.click();
    await expect(
      page.getByText("Sim. Mídia é opcional nos contratos que a suportam")
    ).toBeVisible();

    const hasHorizontalOverflow = await page.evaluate(() => {
      return document.documentElement.scrollWidth > window.innerWidth;
    });
    expect(hasHorizontalOverflow).toBe(false);
  });

  test("Showcase de conversão (/conversion): Validação segura de formulário sem envio externo", async ({ page }) => {
    await page.setViewportSize({ width: 1440, height: 900 });
    await page.goto("/conversion");

    const firstForm = page.locator("form").first();
    await expect(firstForm).toBeVisible();

    const submitButton = firstForm.locator('button[type="submit"]');
    await submitButton.click();

    await expect(firstForm.locator('[role="alert"]').first()).toBeVisible();
  });

  test("Showcase de conversão (/conversion): Analytics respeita enabled: false por padrão", async ({ page }) => {
    await page.setViewportSize({ width: 1440, height: 900 });
    await page.goto("/conversion");

    await page.evaluate(() => {
      (window as unknown as { __analyticsFired?: number }).__analyticsFired = 0;
      window.addEventListener("web-template-analytics", () => {
        (window as unknown as { __analyticsFired?: number }).__analyticsFired =
          ((window as unknown as { __analyticsFired?: number }).__analyticsFired ?? 0) + 1;
      });
    });

    await page.getByRole("button", { name: "Testar evento seguro" }).click();
    await expect(
      page.getByText("Evento bloqueado: analytics desabilitado ou sem consentimento")
    ).toBeVisible();

    const firedCount = await page.evaluate(
      () => (window as unknown as { __analyticsFired?: number }).__analyticsFired ?? 0
    );
    expect(firedCount).toBe(0);
  });

  for (const kit of ["institutional", "landing", "clinic", "professional", "local-business"] as const) {
    test(`Starter Kit (/starter-kits/${kit}): todas as âncoras internas apontam para alvos existentes`, async ({ page }) => {
      await page.setViewportSize({ width: 1440, height: 900 });
      const response = await page.goto(`/starter-kits/${kit}`);
      expect(response?.status()).toBe(200);

      if (kit === "landing") {
        const benefitsLink = page.getByRole("link", { name: "Benefícios" });
        await expect(benefitsLink).toHaveAttribute("href", "#beneficios");
        await expect(page.locator("#beneficios")).toBeAttached();
      }

      const missingTargets = await page.evaluate(() => {
        const links = Array.from(document.querySelectorAll<HTMLAnchorElement>('a[href^="#"]'));
        return links
          .map((link) => link.getAttribute("href") ?? "")
          .filter((href) => href.length > 1)
          .filter((href) => !document.getElementById(href.slice(1)));
      });
      expect(missingTargets).toEqual([]);

      await page.setViewportSize({ width: 320, height: 568 });
      const hasHorizontalOverflow320 = await page.evaluate(
        () => document.documentElement.scrollWidth > window.innerWidth
      );
      expect(hasHorizontalOverflow320).toBe(false);
    });
  }
});
