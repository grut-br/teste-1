import type { Metadata } from "next";
import "@/styles/landing-page.css";
import { Header } from "@/components/layout/Header";
import { Footer } from "@/components/layout/Footer";
import { AnnouncementBar } from "@/components/sections/AnnouncementBar";
import { LandingHero } from "@/components/sections/LandingHero";
import { MarqueeBand } from "@/components/sections/MarqueeBand";
import { ProblemSection } from "@/components/sections/ProblemSection";
import { StepsSection } from "@/components/sections/StepsSection";
import { SpecialistSection } from "@/components/sections/SpecialistSection";
import { SocialProofSection } from "@/components/sections/SocialProofSection";
import { FAQSection } from "@/components/sections/FAQSection";
import { FinalCtaSection } from "@/components/sections/FinalCtaSection";
import { Container } from "@/components/ui/Container";
import { siteConfig } from "@/config/site";
import { landingPageContent } from "@/content/landing-page";
import { createPageMetadata } from "@/lib/seo/metadata";

export const metadata: Metadata = createPageMetadata({
  path: "/",
  title: "Aulão Estratégico de Produtos de Entrada",
  description:
    "Aprenda a estruturar sua primeira oferta digital de entrada com método enxuto, página clara e foco em validação.",
  keywords: [
    "produto digital de entrada",
    "aulão estratégico",
    "landing page",
    "oferta enxuta",
    "validação de produto",
  ],
});

export default function HomePage() {
  return (
    <div className="lp-shell">
      <AnnouncementBar {...landingPageContent.announcement} />

      <Header
        brand={siteConfig.name}
        links={landingPageContent.navigation}
        action={{
          label: "Reservar lugar",
          href: "#inscricao",
          variant: "primary",
        }}
      />

      <main>
        <LandingHero
          {...landingPageContent.hero}
          profileOptions={landingPageContent.profileOptions}
        />

        <MarqueeBand items={landingPageContent.marqueePrimary} tone="accent" />

        <ProblemSection {...landingPageContent.problem} />

        <StepsSection {...landingPageContent.steps} />

        <MarqueeBand
          items={landingPageContent.marqueeSecondary}
          tone="subtle"
          reverse
        />

        <SpecialistSection {...landingPageContent.specialist} />

        <SocialProofSection {...landingPageContent.socialProof} />

        <div id="faq">
          <FAQSection
            title={landingPageContent.faq.title}
            items={landingPageContent.faq.items}
          />
        </div>

        <FinalCtaSection
          {...landingPageContent.finalCta}
          profileOptions={landingPageContent.profileOptions}
          agendaModal={landingPageContent.agendaModal}
        />
      </main>

      <Footer
        brand={siteConfig.name}
        description={landingPageContent.footer.description}
        groups={landingPageContent.footer.groups}
        legal={[
          { label: "Aviso demonstrativo", href: "#inscricao" },
          { label: "Dúvidas frequentes", href: "#faq" },
        ]}
      />

      <div className="lp-footer-note">
        <Container>
          <p>{landingPageContent.footer.legalNotice}</p>
        </Container>
      </div>
    </div>
  );
}
