import { SectionFrame } from "@/components/sections/SectionFrame";
import { Surface } from "@/components/ui/Surface";
import { Text } from "@/components/ui/Text";
import type { FeatureItem } from "@/types/sections";

type FeatureGridProps = {
  title: string;
  description?: string;
  items: FeatureItem[];
  variant?: "cards" | "list" | "editorial";
};

export function FeatureGrid({ title, description, items, variant = "cards" }: FeatureGridProps) {
  return (
    <SectionFrame eyebrow="Serviços e capacidades" title={title} description={description}>
      <div className={`feature-grid feature-grid--${variant}`}>
        {items.map((item, index) => <Surface as="article" key={`${item.title}-${index}`} className="feature-card">
          {item.eyebrow ? <span className="section-eyebrow">{item.eyebrow}</span> : null}
          <h3>{item.title}</h3>
          <Text muted>{item.description}</Text>
        </Surface>)}
      </div>
    </SectionFrame>
  );
}
