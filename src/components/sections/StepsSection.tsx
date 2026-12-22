import { SectionFrame } from "@/components/sections/SectionFrame";
import { Text } from "@/components/ui/Text";
import type { StepItem } from "@/types/sections";

type StepsSectionProps = {
  eyebrow: string;
  title: string;
  description: string;
  items: StepItem[];
};

export function StepsSection({
  eyebrow,
  title,
  description,
  items,
}: StepsSectionProps) {
  return (
    <div id="etapas" className="lp-steps-wrap">
      <SectionFrame eyebrow={eyebrow} title={title} description={description}>
        <ol className="lp-steps">
          {items.map((step, index) => (
            <li key={step.title} className="lp-step-card">
              <span className="lp-step-card__num">
                {String(index + 1).padStart(2, "0")}
              </span>
              <div className="lp-step-card__body">
                <h3>{step.title}</h3>
                <Text muted>{step.description}</Text>
              </div>
            </li>
          ))}
        </ol>
      </SectionFrame>
    </div>
  );
}
