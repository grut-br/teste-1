import type { Metadata } from "next";
import { seoConfig } from "@/config/seo";
import { getCanonicalUrl, isValidPublicBaseUrl } from "@/lib/seo/canonical";

export type PageSeoInput = {
  path?: string;
  title?: string;
  description?: string;
  image?: string;
  indexable?: boolean;
  keywords?: string[];
};

function resolveTitle(title?: string) {
  return title ? `${title} | ${seoConfig.siteName}` : seoConfig.defaultTitle;
}

export function createSiteMetadata(): Metadata {
  return createPageMetadata({ description: seoConfig.defaultDescription });
}

export function createPageMetadata({ path = "/", title, description, image, indexable = seoConfig.indexable, keywords }: PageSeoInput = {}): Metadata {
  const canonical = getCanonicalUrl(seoConfig.baseUrl, path);
  const resolvedImage = image || seoConfig.defaultImage;
  const metadata: Metadata = {
    title: resolveTitle(title),
    description: description || seoConfig.defaultDescription,
    keywords,
    robots: indexable ? { index: true, follow: true } : { index: false, follow: false, nocache: true },
    alternates: canonical ? { canonical } : undefined,
    openGraph: {
      type: "website",
      siteName: seoConfig.siteName,
      title: resolveTitle(title),
      description: description || seoConfig.defaultDescription,
      url: canonical,
      locale: seoConfig.locale.replace("-", "_"),
      images: resolvedImage ? [{ url: resolvedImage }] : undefined,
    },
    twitter: {
      card: resolvedImage ? "summary_large_image" : "summary",
      title: resolveTitle(title),
      description: description || seoConfig.defaultDescription,
      images: resolvedImage ? [resolvedImage] : undefined,
    },
  };

  if (isValidPublicBaseUrl(seoConfig.baseUrl)) {
    metadata.metadataBase = new URL(seoConfig.baseUrl);
  }

  return metadata;
}
