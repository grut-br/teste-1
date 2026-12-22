import { Container } from "@/components/ui/Container";
import type { ProblemCardItem } from "@/types/landing-page";

type ProblemSectionProps = {
  eyebrow: string;
  title: string;
  description: string;
  items: ProblemCardItem[];
  callout: {
    title: string;
    text: string;
  };
};

export function ProblemSection({
  eyebrow,
  title,
  description,
  items,
  callout,
}: ProblemSectionProps) {
  return (
    <section
      id="problema"
      className="lp-section lp-problem"
      aria-labelledby="problem-title"
    >
      <Container>
        <div className="lp-problem__layout">
          <div className="lp-problem__intro">
            <span className="lp-eyebrow">{eyebrow}</span>
            <h2 id="problem-title" className="lp-section__title">
              {title}
            </h2>
            <p className="lp-section__desc">{description}</p>
            <div className="lp-callout">
              <h3>{callout.title}</h3>
              <p>{callout.text}</p>
            </div>
          </div>

          <div className="lp-problem__grid">
            {items.map((item) => (
              <article key={item.code} className="lp-problem-card">
                <span className="lp-problem-card__code">{item.code}</span>
                <h3>{item.title}</h3>
                <p>{item.description}</p>
              </article>
            ))}
          </div>
        </div>
      </Container>
    </section>
  );
}
