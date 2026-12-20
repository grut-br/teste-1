import { SectionFrame } from "@/components/sections/SectionFrame";

export function StatsSection({ title, items }: { title: string; items: Array<{ value: string; label: string }> }) {
  return <SectionFrame eyebrow="Em destaque" title={title}><div className="stats-grid">{items.map((item) => <div className="stat" key={item.label}><strong>{item.value}</strong><span>{item.label}</span></div>)}</div></SectionFrame>;
}
