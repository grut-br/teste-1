import { notFound } from "next/navigation";
import type { Metadata } from "next";
import { starterKitCatalog, starterKitIds } from "@/starter-kits/catalog";
import { StarterKitPage } from "@/starter-kits/StarterKitPage";

export function generateStaticParams() {
  return starterKitIds.map((kit) => ({ kit }));
}

export async function generateMetadata({ params }: { params: Promise<{ kit: string }> }): Promise<Metadata> {
  const { kit } = await params;
  const config = starterKitCatalog[kit as keyof typeof starterKitCatalog];
  return config ? { title: `${config.name} — demonstração interna`, robots: { index: false, follow: false } } : {};
}

export default async function StarterKitRoute({ params }: { params: Promise<{ kit: string }> }) {
  if (process.env.NODE_ENV === "production") notFound();
  const { kit } = await params;
  const config = starterKitCatalog[kit as keyof typeof starterKitCatalog];
  if (!config) notFound();
  return <StarterKitPage kit={config} />;
}
