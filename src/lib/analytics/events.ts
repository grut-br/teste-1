import { conversionConfig, type AnalyticsConfig } from "@/config/conversion";

export type AnalyticsEventName =
  | "cta_click"
  | "whatsapp_click"
  | "form_start"
  | "form_validation_error"
  | "form_submit_intent"
  | "contact_phone_click"
  | "contact_email_click";

export type SafeEventProperties = Record<string, string | number | boolean | undefined>;
export type AnalyticsAdapter = (event: AnalyticsEventName, properties?: SafeEventProperties) => void;

export type TrackEventOptions = {
  hasConsent?: boolean;
  config?: Partial<AnalyticsConfig>;
};

const FORBIDDEN_PROPERTY_KEY = /email|phone|message|name|address|ip|nome|telefone|mensagem|endereco|endereço/i;

let adapter: AnalyticsAdapter | undefined;
let configOverride: Partial<AnalyticsConfig> | undefined;
let analyticsConsent = false;

function getEffectiveAnalyticsConfig(override?: Partial<AnalyticsConfig>): AnalyticsConfig {
  return {
    ...conversionConfig.analytics,
    ...configOverride,
    ...override,
  };
}

export function configureAnalytics(nextAdapter?: AnalyticsAdapter, nextConfig?: Partial<AnalyticsConfig>) {
  adapter = nextAdapter;
  configOverride = nextConfig;
}

export function setAnalyticsConsent(granted: boolean) {
  analyticsConsent = granted;
}

export function getAnalyticsConsent() {
  return analyticsConsent;
}

export function resetAnalyticsState() {
  adapter = undefined;
  configOverride = undefined;
  analyticsConsent = false;
}

export function canTrackAnalytics(options: TrackEventOptions = {}): boolean {
  const effectiveConfig = getEffectiveAnalyticsConfig(options.config);
  if (!effectiveConfig.enabled) return false;
  if (effectiveConfig.requiresConsent) {
    const hasConsent = options.hasConsent ?? analyticsConsent;
    if (!hasConsent) return false;
  }
  return true;
}

export function sanitizeEventProperties(properties: SafeEventProperties = {}): SafeEventProperties {
  return Object.fromEntries(
    Object.entries(properties).filter(([key, value]) => {
      return !FORBIDDEN_PROPERTY_KEY.test(key) && ["string", "number", "boolean"].includes(typeof value);
    })
  );
}

export function trackEvent(
  event: AnalyticsEventName,
  properties: SafeEventProperties = {},
  options: TrackEventOptions = {}
): boolean {
  if (typeof window === "undefined") return false;
  if (!canTrackAnalytics(options)) return false;

  const safeProperties = sanitizeEventProperties(properties);
  adapter?.(event, safeProperties);
  window.dispatchEvent(new CustomEvent("web-template-analytics", { detail: { event, properties: safeProperties } }));
  return true;
}
