import { existsSync, readFileSync } from "node:fs";
import { join } from "node:path";

export function isValidPublicBaseUrl(value) {
  if (!value) return false;
  try {
    const url = new URL(value);
    const localHost = ["localhost", "127.0.0.1", "0.0.0.0"].includes(url.hostname);
    return ["http:", "https:"].includes(url.protocol) && !localHost;
  } catch {
    return false;
  }
}

function readStringProperty(source, propertyName) {
  const match = source.match(new RegExp(`\\b${propertyName}\\s*:\\s*"([^"]*)"`));
  return match ? match[1] : "";
}

export function readProjectSiteConfig(root = process.cwd()) {
  const siteConfigPath = join(root, "src", "config", "site.ts");
  const source = existsSync(siteConfigPath) ? readFileSync(siteConfigPath, "utf8") : "";

  const configuredSiteName = readStringProperty(source, "siteName") || readStringProperty(source, "name");
  const configuredSiteUrl = readStringProperty(source, "url");

  const siteName = (process.env.VALIDATE_SITE_NAME || configuredSiteName).trim();
  const rawBaseUrl = (process.env.NEXT_PUBLIC_SITE_URL || process.env.VALIDATE_SITE_URL || configuredSiteUrl).trim();
  const normalizedBaseUrl = rawBaseUrl.replace(/\/$/, "");

  return {
    siteName,
    baseUrl: isValidPublicBaseUrl(normalizedBaseUrl) ? normalizedBaseUrl : "",
  };
}
