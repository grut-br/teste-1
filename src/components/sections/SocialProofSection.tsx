import { Container } from "@/components/ui/Container";
import { TestimonialCarousel } from "@/features/landing/TestimonialCarousel";
import type { DemoMetricItem, DemoTestimonialItem } from "@/types/landing-page";

type SocialProofSectionProps = {
  eyebrow: string;
  title: string;
  description: string;
  notice: string;
  metrics: DemoMetricItem[];
  testimonials: DemoTestimonialItem[];
};

export function SocialProofSection({
  eyebrow,
  title,
  description,
  notice,
  metrics,
  testimonials,
}: SocialProofSectionProps) {
  return (
    <section
      id="depoimentos"
      className="lp-section lp-proof"
      aria-labelledby="proof-title"
    >
      <Container>
        <div className="lp-proof__header">
          <span className="lp-eyebrow">{eyebrow}</span>
          <h2 id="proof-title" className="lp-section__title">
            {title}
          </h2>
          <p className="lp-section__desc">{description}</p>
          <p className="lp-proof__notice">{notice}</p>
        </div>

        <div className="lp-proof__metrics" aria-label="Indicadores demonstrativos">
          {metrics.map((metric) => (
            <div key={metric.label} className="lp-metric-card">
              <strong>{metric.value}</strong>
              <span>{metric.label}</span>
            </div>
          ))}
        </div>

        <TestimonialCarousel items={testimonials} />
      </Container>
    </section>
  );
}
