import { SectionFrame } from "@/components/sections/SectionFrame";
import { Surface } from "@/components/ui/Surface";
import { Text } from "@/components/ui/Text";
import type { TestimonialItem } from "@/types/sections";

export function TestimonialGrid({ title, items }: { title: string; items: TestimonialItem[] }) {
  return <SectionFrame eyebrow="Demonstração fictícia" title={title}><div className="testimonial-grid">{items.map((item) => <Surface as="figure" key={item.name} className="testimonial"><blockquote>“{item.quote}”</blockquote><figcaption><strong>{item.name}</strong>{item.role ? <Text size="sm" muted>{item.role}</Text> : null}</figcaption></Surface>)}</div></SectionFrame>;
}
