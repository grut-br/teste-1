import { seoConfig, type SeoBusiness } from "@/config/seo";
import { getCanonicalUrl } from "@/lib/seo/canonical";

type JsonLd = Record<string, unknown>;

export function buildOrganizationJsonLd(business: Partial<SeoBusiness> = {}): JsonLd {
  const entity = { ...seoConfig.business, ...business };
  const data: JsonLd = {
    "@context": "https://schema.org",
    "@type": entity.type,
    name: seoConfig.businessName,
    url: getCanonicalUrl(seoConfig.baseUrl),
    logo: entity.logo,
    legalName: entity.legalName,
    telephone: entity.telephone,
    email: entity.email,
    sameAs: seoConfig.socialProfiles.length ? seoConfig.socialProfiles : undefined,
  };

  if (entity.address) data.address = { "@type": "PostalAddress", ...entity.address };
  if (entity.areaServed?.length) data.areaServed = entity.areaServed;
  if (entity.latitude !== undefined && entity.longitude !== undefined) {
    data.geo = { "@type": "GeoCoordinates", latitude: entity.latitude, longitude: entity.longitude };
  }
  if (entity.openingHours?.length) data.openingHours = entity.openingHours;

  return removeEmpty(data);
}

export function buildWebSiteJsonLd() {
  return removeEmpty({
    "@context": "https://schema.org",
    "@type": "WebSite",
    name: seoConfig.siteName,
    url: getCanonicalUrl(seoConfig.baseUrl),
    inLanguage: seoConfig.language,
  });
}

export function buildBreadcrumbJsonLd(items: Array<{ name: string; path: string }>) {
  return {
    "@context": "https://schema.org",
    "@type": "BreadcrumbList",
    itemListElement: items.map((item, index) => ({
      "@type": "ListItem",
      position: index + 1,
      name: item.name,
      item: getCanonicalUrl(seoConfig.baseUrl, item.path),
    })),
  };
}

export function buildLocalBusinessJsonLd(business: Partial<SeoBusiness>) {
  return buildOrganizationJsonLd({ ...business, type: business.type || "LocalBusiness" });
}

export function buildServiceJsonLd(input: { name: string; description: string; path?: string }) {
  return removeEmpty({
    "@context": "https://schema.org",
    "@type": "Service",
    name: input.name,
    description: input.description,
    url: input.path ? getCanonicalUrl(seoConfig.baseUrl, input.path) : undefined,
    provider: buildOrganizationJsonLd(),
  });
}

function removeEmpty<T>(value: T): T {
  if (Array.isArray(value)) return value.filter((item) => item !== undefined).map(removeEmpty) as T;
  if (!value || typeof value !== "object") return value;
  return Object.fromEntries(Object.entries(value).filter(([, item]) => item !== undefined && item !== "").map(([key, item]) => [key, removeEmpty(item)])) as T;
}
