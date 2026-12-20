import { SectionFrame } from "@/components/sections/SectionFrame";
import { Surface } from "@/components/ui/Surface";
import { Text } from "@/components/ui/Text";

type AboutSectionProps = {
  title: string;
  description: string;
  facts?: Array<{ label: string; value: string }>;
  variant?: "split" | "editorial";
};

export function AboutSection({ title, description, facts = [], variant = "split" }: AboutSectionProps) {
  return (
    <SectionFrame eyebrow="Sobre" title={title} className={`about-section about-section--${variant}`}>
      <div className="about-section__grid">
        <Text size="lg">{description}</Text>
        {facts.length ? <div className="about-section__facts">{facts.map((fact) => <Surface key={fact.label} tone="raised" className="fact"><strong>{fact.value}</strong><Text size="sm" muted>{fact.label}</Text></Surface>)}</div> : null}
      </div>
    </SectionFrame>
  );
}
