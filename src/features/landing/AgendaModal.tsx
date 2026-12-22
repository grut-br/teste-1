import type { AgendaBlockItem } from "@/types/landing-page";

type AgendaModalProps = {
  buttonLabel: string;
  title: string;
  subtitle: string;
  blocks: AgendaBlockItem[];
  note: string;
};

/**
 * Cronograma expansível nativo (Server Component, zero JS) via HTML5 <details>/<summary>.
 * Mantém acessibilidade completa de teclado e respeita o orçamento de Client Components do boiler.
 */
export function AgendaModal({
  buttonLabel,
  title,
  subtitle,
  blocks,
  note,
}: AgendaModalProps) {
  return (
    <details className="lp-agenda-disclosure">
      <summary className="ds-button ds-button--quiet lp-agenda-disclosure__trigger">
        {buttonLabel}
      </summary>

      <div className="lp-modal lp-agenda-disclosure__panel" role="region" aria-label={title}>
        <div className="lp-modal__header">
          <div>
            <h3 className="lp-modal__title">{title}</h3>
            <p className="lp-modal__subtitle">{subtitle}</p>
          </div>
        </div>

        <ol className="lp-modal__list">
          {blocks.map((block) => (
            <li key={block.minute}>
              <span className="lp-modal__time">{block.minute}</span>
              <div>
                <h4>{block.title}</h4>
                <p>{block.description}</p>
              </div>
            </li>
          ))}
        </ol>

        <div className="lp-modal__footer">
          <p>{note}</p>
        </div>
      </div>
    </details>
  );
}
