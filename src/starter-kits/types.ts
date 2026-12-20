import type { VisualThemeId } from "@/config/visual";
import type { ActionLink, FaqItem, FeatureItem, GalleryItem, StepItem, TestimonialItem } from "@/types/sections";

export type StarterKitId = "institutional" | "landing" | "clinic" | "professional" | "local-business";

export type StarterKitSection =
  | { id?: string; type: "about"; title: string; description: string; facts?: Array<{ label: string; value: string }>; variant?: "split" | "editorial" }
  | { id?: string; type: "features"; title: string; description?: string; items: FeatureItem[]; variant?: "cards" | "list" | "editorial" }
  | { id?: string; type: "process"; title: string; steps: StepItem[] }
  | { id?: string; type: "stats"; title: string; items: Array<{ value: string; label: string }> }
  | { id?: string; type: "faq"; title: string; items: FaqItem[] }
  | { id?: string; type: "gallery"; title: string; items: GalleryItem[]; variant?: "grid" | "feature" }
  | { id?: string; type: "testimonials"; title: string; items: TestimonialItem[] };

export type StarterKitConfig = {
  id: StarterKitId;
  name: string;
  audience: string;
  description: string;
  theme: VisualThemeId;
  pages: string[];
  contactAnchor?: string;
  navigation: Array<{ label: string; href: string }>;
  hero: { eyebrow: string; title: string; description: string; actions: ActionLink[] };
  sections: StarterKitSection[];
  cta: { title: string; description: string; action: ActionLink };
  demoNotice: string;
};
