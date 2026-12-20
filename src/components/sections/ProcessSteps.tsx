import { SectionFrame } from "@/components/sections/SectionFrame";
import { Text } from "@/components/ui/Text";
import type { StepItem } from "@/types/sections";

export function ProcessSteps({ title, steps }: { title: string; steps: StepItem[] }) {
  return <SectionFrame eyebrow="Como funciona" title={title}><ol className="process-steps">{steps.map((step, index) => <li key={step.title}><span className="process-steps__number">{String(index + 1).padStart(2, "0")}</span><div><h3>{step.title}</h3><Text muted>{step.description}</Text></div></li>)}</ol></SectionFrame>;
}
