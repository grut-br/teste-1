import { SectionFrame } from "@/components/sections/SectionFrame";
import { Text } from "@/components/ui/Text";
import { TrackedLink } from "@/features/conversion/TrackedLink";

export function CTASection({ title, description, action, variant = "accent" }: { title: string; description?: string; action: { label: string; href: string; trackingId?: string }; variant?: "accent" | "quiet" }) {
  return <SectionFrame className={`cta-section cta-section--${variant}`}><div className="cta-section__inner"><div><h2>{title}</h2>{description ? <Text>{description}</Text> : null}</div><TrackedLink className="ds-button ds-button--secondary" href={action.href} event="cta_click" eventProperties={{ location: action.trackingId ?? "cta-section" }}>{action.label}</TrackedLink></div></SectionFrame>;
}
