import { Container } from "@/components/ui/Container";
import { AgendaModal } from "@/features/landing/AgendaModal";
import { LeadCaptureForm } from "@/features/landing/LeadCaptureForm";
import type { AgendaBlockItem } from "@/types/landing-page";

type FinalCtaSectionProps = {
  eyebrow: string;
  title: string;
  description: string;
  bullets: string[];
  agendaButtonLabel: string;
  formTitle: string;
  formDescription: string;
  profileOptions: string[];
  agendaModal: {
    title: string;
    subtitle: string;
    blocks: AgendaBlockItem[];
    note: string;
  };
};

export function FinalCtaSection({
  eyebrow,
  title,
  description,
  bullets,
  agendaButtonLabel,
  formTitle,
  formDescription,
  profileOptions,
  agendaModal,
}: FinalCtaSectionProps) {
  return (
    <section
      id="inscricao-final"
      className="lp-section lp-final-cta"
      aria-labelledby="final-cta-title"
    >
      <Container>
        <div className="lp-final-cta__grid">
          <div className="lp-final-cta__copy">
            <span className="lp-eyebrow">{eyebrow}</span>
            <h2 id="final-cta-title" className="lp-section__title">
              {title}
            </h2>
            <p className="lp-section__desc">{description}</p>

            <ul className="lp-final-cta__bullets">
              {bullets.map((bullet) => (
                <li key={bullet}>
                  <span aria-hidden="true" className="lp-hero__check">
                    ✓
                  </span>
                  {bullet}
                </li>
              ))}
            </ul>

            <div className="lp-final-cta__actions">
              <AgendaModal
                buttonLabel={agendaButtonLabel}
                title={agendaModal.title}
                subtitle={agendaModal.subtitle}
                blocks={agendaModal.blocks}
                note={agendaModal.note}
              />
            </div>
          </div>

          <div className="lp-final-cta__form">
            <LeadCaptureForm
              title={formTitle}
              description={formDescription}
              profileOptions={profileOptions}
              submitLabel="Concluir simulação final"
              variant="cta"
            />
          </div>
        </div>
      </Container>
    </section>
  );
}
