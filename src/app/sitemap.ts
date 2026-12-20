import type { MetadataRoute } from "next";
import { seoConfig } from "@/config/seo";
import { getCanonicalUrl } from "@/lib/seo/canonical";

export const dynamic = "force-static";

export default function sitemap(): MetadataRoute.Sitemap {
  return seoConfig.pages.flatMap((page) => {
    if (page.indexable === false) return [];
    const url = getCanonicalUrl(seoConfig.baseUrl, page.path);
    return url ? [{ url, changeFrequency: page.changeFrequency, priority: page.priority, lastModified: page.lastModified }] : [];
  });
}
