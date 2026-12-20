import { AboutSection } from "@/components/sections/AboutSection";
import { CTASection } from "@/components/sections/CTASection";
import { FAQSection } from "@/components/sections/FAQSection";
import { FeatureGrid } from "@/components/sections/FeatureGrid";
import { GallerySection } from "@/components/sections/GallerySection";
import { Hero } from "@/components/sections/Hero";
import { ProcessSteps } from "@/components/sections/ProcessSteps";
import { StatsSection } from "@/components/sections/StatsSection";
import { ContactForm } from "@/features/contact/ContactForm";
import { Footer } from "@/components/layout/Footer";
import { Header } from "@/components/layout/Header";
import { Badge } from "@/components/ui/Badge";
import { Container } from "@/components/ui/Container";
import { Stack } from "@/components/ui/Stack";
import { Text } from "@/components/ui/Text";
import type { StarterKitConfig, StarterKitSection } from "@/starter-kits/types";

const demoPhone = "5511999999999";

export function StarterKitPage({ kit }: { kit: StarterKitConfig }) {
  const contactId = kit.contactAnchor ?? "contato";
  return <div className="starter-kit-demo" data-theme={kit.theme}>
    <Header brand={kit.name} links={kit.navigation.map((link) => ({ ...link, active: false }))} action={{ label: "Contato", href: `#${contactId}`, variant: "primary" }} />
    <main>
      <Hero {...kit.hero} media={<div className="showcase-media" aria-label="Área visual demonstrativa"><span>{kit.audience}</span><strong>{kit.name}</strong></div>} />
      <div className="starter-kit-demo__notice"><Container><Badge>Conteúdo de demonstração</Badge><Text muted>{kit.demoNotice}</Text></Container></div>
      {kit.sections.map((section, index) => <div id={sectionAnchor(section, index)} key={`${section.type}-${index}`}><KitSection section={section} /></div>)}
      <section id={contactId} className="site-section starter-kit-demo__contact"><Container><Stack gap="lg"><Stack gap="sm"><Badge>Ação configurável</Badge><Text muted>O formulário abaixo usa dados fictícios e prepara uma conversa; não confirma envio nem agendamento.</Text></Stack><ContactForm whatsappPhone={demoPhone} intent={kit.id === "clinic" ? "appointment" : "contact"} title="Iniciar contato" description="Demonstração do fluxo opcional de conversão." requiresConsent /></Stack></Container></section>
      <CTASection {...kit.cta} action={{ ...kit.cta.action, trackingId: kit.id }} />
    </main>
    <Footer brand={kit.name} description={kit.description} legal={[{ label: "Demonstração interna", href: "/starter-kits" }]} />
  </div>;
}

function KitSection({ section }: { section: StarterKitSection }) {
  switch (section.type) {
    case "about": return <AboutSection {...section} />;
    case "features": return <FeatureGrid {...section} />;
    case "process": return <ProcessSteps {...section} />;
    case "stats": return <StatsSection {...section} />;
    case "faq": return <FAQSection {...section} />;
    case "gallery": return <GallerySection {...section} />;
    case "testimonials": return <section className="site-section"><Container><h2>{section.title}</h2><div className="testimonial-grid">{section.items.map((item) => <figure className="testimonial ds-surface" key={item.name}><blockquote>“{item.quote}”</blockquote><figcaption>{item.name}</figcaption></figure>)}</div></Container></section>;
  }
}

function sectionAnchor(section: StarterKitSection, index: number) {
  const anchors: Record<StarterKitSection["type"], string> = { about: "sobre", features: "servicos", process: "processo", stats: `destaques-${index}`, faq: "duvidas", gallery: "galeria", testimonials: "prova-social" };
  return section.id ?? anchors[section.type];
}
