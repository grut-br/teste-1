import { siteConfig } from "@/config/site";

export type BusinessSchemaType =
  | "Organization"
  | "LocalBusiness"
  | "ProfessionalService"
  | "MedicalBusiness"
  | "Physician";

export type SeoAddress = {
  streetAddress?: string;
  addressLocality?: string;
  addressRegion?: string;
  postalCode?: string;
  addressCountry?: string;
};

export type SeoBusiness = {
  type: BusinessSchemaType;
  legalName?: string;
  logo?: string;
  telephone?: string;
  email?: string;
  address?: SeoAddress;
  areaServed?: string[];
  latitude?: number;
  longitude?: number;
  openingHours?: string[];
};

export type SeoPage = {
  path: string;
  title?: string;
  description?: string;
  indexable?: boolean;
  changeFrequency?: "daily" | "weekly" | "monthly" | "yearly";
  priority?: number;
  lastModified?: string;
};

const configuredBaseUrl = process.env.NEXT_PUBLIC_SITE_URL || siteConfig.url;
const seoPages: SeoPage[] = [
  {
    path: "/",
    title: "Aulão Estratégico de Produtos de Entrada",
    description:
      "Aprenda a estruturar sua primeira oferta digital de entrada com método enxuto, página clara e foco em validação.",
    indexable: true,
    changeFrequency: "monthly",
    priority: 1,
  },
];

export const seoConfig = {
  siteName: siteConfig.siteName,
  businessName: siteConfig.name,
  baseUrl: configuredBaseUrl.replace(/\/$/, ""),
  locale: siteConfig.locale,
  language: "pt-BR",
  defaultTitle: siteConfig.siteName,
  titleTemplate: `%s | ${siteConfig.siteName}`,
  defaultDescription:
    "Aprenda a estruturar sua primeira oferta digital de entrada com método enxuto, página clara e foco em validação.",
  defaultImage: "",
  indexable: true,
  socialProfiles: [] as string[],
  business: {
    type: "Organization" as BusinessSchemaType,
    email: siteConfig.contact.email || undefined,
    telephone: siteConfig.contact.phone || undefined,
  } satisfies SeoBusiness,
  pages: seoPages,
} as const;
