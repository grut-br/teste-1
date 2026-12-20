import { SectionFrame } from "@/components/sections/SectionFrame";
import Image from "next/image";
import type { GalleryItem } from "@/types/sections";

export function GallerySection({ title, items, variant = "grid" }: { title: string; items: GalleryItem[]; variant?: "grid" | "feature" }) {
  return <SectionFrame eyebrow="Galeria demonstrativa" title={title}><div className={`gallery gallery--${variant}`}>{items.map((item) => <figure className="gallery__item" key={item.label}>{item.image ? <Image src={item.image.src} alt={item.image.alt} width={1200} height={800} /> : <div className="gallery__placeholder" role="img" aria-label={`Imagem demonstrativa: ${item.label}`}>{item.label}</div>}<figcaption><strong>{item.label}</strong>{item.description ? <span>{item.description}</span> : null}</figcaption></figure>)}</div></SectionFrame>;
}
