import { expect, test } from "@playwright/test";
import AxeBuilder from "@axe-core/playwright";

const REAL_ROUTES = [
  "/",
  "/components",
  "/conversion",
  "/design-system",
  "/starter-kits/institutional",
  "/starter-kits/landing",
  "/starter-kits/clinic",
  "/starter-kits/professional",
  "/starter-kits/local-business",
] as const;

test.describe("Auditoria Automatizada de Acessibilidade (axe-core + Playwright)", () => {
  for (const route of REAL_ROUTES) {
    test(`Rota real (${route}) não possui violações WCAG 2.2 AA no axe-core`, async ({ page }) => {
      await page.goto(route);

      const results = await new AxeBuilder({ page })
        .withTags(["wcag2a", "wcag2aa", "wcag21a", "wcag21aa", "wcag22aa"])
        .analyze();

      const bySeverity = {
        critical: results.violations.filter((v) => v.impact === "critical"),
        serious: results.violations.filter((v) => v.impact === "serious"),
        moderate: results.violations.filter((v) => v.impact === "moderate"),
        minor: results.violations.filter((v) => v.impact === "minor"),
      };

      expect(
        results.violations,
        `Violações encontradas em ${route} (por severidade: ${JSON.stringify({
          critical: bySeverity.critical.map((v) => v.id),
          serious: bySeverity.serious.map((v) => v.id),
          moderate: bySeverity.moderate.map((v) => v.id),
          minor: bySeverity.minor.map((v) => v.id),
        })}): ${JSON.stringify(results.violations, null, 2)}`
      ).toEqual([]);
    });
  }

  test("Navegação por teclado, foco visível, estados de erro e prefers-reduced-motion", async ({ page }) => {
    await page.emulateMedia({ reducedMotion: "reduce" });
    await page.setViewportSize({ width: 390, height: 844 });
    await page.goto("/starter-kits/clinic");

    await page.keyboard.press("Tab");
    const focusVisible = await page.evaluate(() => {
      const el = document.activeElement;
      if (!el || el === document.body) return false;
      const style = getComputedStyle(el);
      return style.outlineStyle !== "none" && parseFloat(style.outlineWidth) > 0;
    });
    expect(focusVisible).toBe(true);

    const menuToggle = page.locator("header button[aria-expanded]");
    await expect(menuToggle).toHaveAttribute("aria-controls", "primary-navigation");
    await menuToggle.click();
    await expect(menuToggle).toHaveAttribute("aria-expanded", "true");
    await menuToggle.click();

    const submitButton = page.locator('form button[type="submit"]').first();
    await submitButton.scrollIntoViewIfNeeded();
    await submitButton.click();
    await expect(page.locator('form [aria-invalid="true"]').first()).toBeVisible();
    await expect(page.locator('form [role="alert"]').first()).toBeVisible();

    const transitionDuration = await page.evaluate(() => getComputedStyle(document.body).transitionDuration);
    expect(parseFloat(transitionDuration)).toBeLessThanOrEqual(0.001);
  });

  test("Verificação de detecção ativa: axe-core detecta problemas reais em fixture intencional de teste", async ({ page }) => {
    await page.setContent(`
      <!DOCTYPE html>
      <html lang="pt-BR">
        <head><title>Fixture de Teste axe-core</title></head>
        <body>
          <main>
            <h1>Teste de Detecção</h1>
            <img src="/placeholder.png" />
            <input type="text" id="campo-sem-label" />
            <button aria-expanded="valor-invalido"></button>
            <p style="color: #c76545; background-color: #f7faf8;">Texto com contraste insuficiente (3.71:1)</p>
          </main>
        </body>
      </html>
    `);

    const results = await new AxeBuilder({ page })
      .withTags(["wcag2a", "wcag2aa", "wcag21a", "wcag21aa", "wcag22aa"])
      .analyze();
    const detectedRuleIds = results.violations.map((v) => v.id);

    expect(results.violations.length).toBeGreaterThan(0);
    expect(detectedRuleIds).toEqual(
      expect.arrayContaining(["image-alt", "label", "button-name", "color-contrast"])
    );
  });
});
