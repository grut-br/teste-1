import { SectionFrame } from "@/components/sections/SectionFrame";
import type { FaqItem } from "@/types/sections";

export function FAQSection({ title, items }: { title: string; items: FaqItem[] }) {
  return <SectionFrame eyebrow="Perguntas frequentes" title={title}><div className="faq-list">{items.map((item) => <details key={item.question}><summary>{item.question}</summary><p>{item.answer}</p></details>)}</div></SectionFrame>;
}
