import assert from "node:assert/strict";
import { existsSync } from "node:fs";
import { registerHooks } from "node:module";
import { afterEach, beforeEach, describe, it } from "node:test";
import { join, resolve } from "node:path";
import { pathToFileURL } from "node:url";

const projectRoot = process.cwd();

registerHooks({
  resolve(specifier, context, nextResolve) {
    if (specifier.startsWith("@/")) {
      const relativeTarget = specifier.slice(2);
      const candidates = [
        join(projectRoot, "src", `${relativeTarget}.ts`),
        join(projectRoot, "src", `${relativeTarget}.tsx`),
        join(projectRoot, "src", relativeTarget, "index.ts"),
      ];
      const match = candidates.find((candidate) => existsSync(candidate));
      if (match) {
        return nextResolve(pathToFileURL(resolve(match)).href, context);
      }
    }
    return nextResolve(specifier, context);
  },
});

const eventsModule = await import("../../src/lib/analytics/events.ts");
const { conversionConfig } = await import("../../src/config/conversion.ts");

const {
  canTrackAnalytics,
  configureAnalytics,
  getAnalyticsConsent,
  resetAnalyticsState,
  sanitizeEventProperties,
  setAnalyticsConsent,
  trackEvent,
} = eventsModule;

describe("analytics/events — governança de enabled, requiresConsent e privacidade", () => {
  const originalWindow = globalThis.window;
  const originalAnalyticsConfig = { ...conversionConfig.analytics };
  let dispatchedEvents = [];

  beforeEach(() => {
    dispatchedEvents = [];
    Object.assign(conversionConfig.analytics, originalAnalyticsConfig);
    resetAnalyticsState();

    globalThis.window = {
      dispatchEvent(event) {
        dispatchedEvents.push(event);
        return true;
      },
    };
  });

  afterEach(() => {
    Object.assign(conversionConfig.analytics, originalAnalyticsConfig);
    resetAnalyticsState();
    if (originalWindow === undefined) {
      delete globalThis.window;
    } else {
      globalThis.window = originalWindow;
    }
  });

  it("não dispara eventos por padrão quando conversionConfig.analytics.enabled é false", () => {
    const received = [];
    configureAnalytics((event, properties) => received.push({ event, properties }));

    const result = trackEvent("cta_click", { location: "hero", intent: "contact" });

    assert.equal(result, false);
    assert.equal(canTrackAnalytics(), false);
    assert.equal(received.length, 0);
    assert.equal(dispatchedEvents.length, 0);
  });

  it("não dispara mesmo com consentimento quando enabled é false", () => {
    const received = [];
    configureAnalytics((event, properties) => received.push({ event, properties }));
    setAnalyticsConsent(true);

    const result = trackEvent("whatsapp_click", { intent: "quote" }, { hasConsent: true });

    assert.equal(result, false);
    assert.equal(received.length, 0);
    assert.equal(dispatchedEvents.length, 0);
  });

  it("bloqueia evento quando enabled é true e requiresConsent é true sem consentimento", () => {
    const received = [];
    conversionConfig.analytics.enabled = true;
    conversionConfig.analytics.requiresConsent = true;
    configureAnalytics((event, properties) => received.push({ event, properties }));

    const result = trackEvent("form_start", { intent: "contact" });

    assert.equal(getAnalyticsConsent(), false);
    assert.equal(canTrackAnalytics(), false);
    assert.equal(result, false);
    assert.equal(received.length, 0);
    assert.equal(dispatchedEvents.length, 0);
  });

  it("dispara evento quando enabled é true e consentimento é concedido via setAnalyticsConsent ou opção por chamada", () => {
    const received = [];
    conversionConfig.analytics.enabled = true;
    conversionConfig.analytics.requiresConsent = true;
    configureAnalytics((event, properties) => received.push({ event, properties }));

    setAnalyticsConsent(true);
    const first = trackEvent("cta_click", { location: "header", intent: "contact" });
    assert.equal(first, true);
    assert.equal(received.length, 1);
    assert.equal(dispatchedEvents.length, 1);

    setAnalyticsConsent(false);
    const blockedAfterRevoke = trackEvent("cta_click", { location: "header" });
    assert.equal(blockedAfterRevoke, false);
    assert.equal(received.length, 1);

    const allowedByOption = trackEvent("whatsapp_click", { intent: "service" }, { hasConsent: true });
    assert.equal(allowedByOption, true);
    assert.equal(received.length, 2);
    assert.equal(dispatchedEvents.length, 2);
  });

  it("dispara evento sem consentimento prévio apenas quando requiresConsent é false e enabled é true", () => {
    const received = [];
    conversionConfig.analytics.enabled = true;
    conversionConfig.analytics.requiresConsent = false;
    configureAnalytics((event, properties) => received.push({ event, properties }));

    const result = trackEvent("form_submit_intent", { intent: "appointment" });

    assert.equal(result, true);
    assert.equal(received.length, 1);
    assert.deepEqual(received[0], {
      event: "form_submit_intent",
      properties: { intent: "appointment" },
    });
  });

  it("filtra dados pessoais e valores não primitivos preservando apenas propriedades seguras", () => {
    const received = [];
    conversionConfig.analytics.enabled = true;
    conversionConfig.analytics.requiresConsent = false;
    configureAnalytics((event, properties) => received.push({ event, properties }));

    const payload = {
      intent: "quote",
      location: "hero",
      fields: 2,
      valid: true,
      name: "Maria Silva",
      fullName: "Maria Silva",
      email: "maria@example.com",
      userEmail: "maria@example.com",
      phone: "11999999999",
      message: "Olá",
      address: "Rua A, 123",
      ip: "127.0.0.1",
      nome: "Maria",
      telefone: "11999999999",
      mensagem: "Oi",
      endereco: "Rua B",
      endereço: "Rua C",
      nested: { unsafe: true },
      missing: undefined,
    };

    const sanitized = sanitizeEventProperties(payload);
    assert.deepEqual(sanitized, {
      intent: "quote",
      location: "hero",
      fields: 2,
      valid: true,
    });

    const result = trackEvent("form_validation_error", payload);
    assert.equal(result, true);
    assert.deepEqual(received[0].properties, {
      intent: "quote",
      location: "hero",
      fields: 2,
      valid: true,
    });
    assert.deepEqual(dispatchedEvents[0].detail, {
      event: "form_validation_error",
      properties: {
        intent: "quote",
        location: "hero",
        fields: 2,
        valid: true,
      },
    });
  });

  it("retorna false em ambiente SSR sem window", () => {
    delete globalThis.window;
    conversionConfig.analytics.enabled = true;
    conversionConfig.analytics.requiresConsent = false;

    const result = trackEvent("cta_click", { location: "ssr" });
    assert.equal(result, false);
  });
});
