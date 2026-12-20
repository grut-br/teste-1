import type { MetadataRoute } from "next";
import { seoConfig } from "@/config/seo";
import { getCanonicalUrl } from "@/lib/seo/canonical";

export const dynamic = "force-static";

const internalDisallowedPaths = [
  "/components",
  "/design-system",
  "/conversion",
  "/starter-kits",
  "/api/",
];

export default function robots(): MetadataRoute.Robots {
  const sitemapUrl = getCanonicalUrl(seoConfig.baseUrl, "/sitemap.xml");
  return {
    rules: [
      seoConfig.indexable
        ? { userAgent: "*", allow: "/", disallow: internalDisallowedPaths }
        : { userAgent: "*", disallow: "/" },
    ],
    sitemap: sitemapUrl,
  };
}
