import { Container } from "@/components/ui/Container";

type AnnouncementBarProps = {
  badge: string;
  text: string;
  linkLabel: string;
  linkHref: string;
};

export function AnnouncementBar({
  badge,
  text,
  linkLabel,
  linkHref,
}: AnnouncementBarProps) {
  return (
    <div className="lp-announcement" role="region" aria-label="Aviso do evento">
      <Container>
        <div className="lp-announcement__inner">
          <span className="lp-announcement__badge">{badge}</span>
          <p className="lp-announcement__text">{text}</p>
          <a className="lp-announcement__link" href={linkHref}>
            {linkLabel} →
          </a>
        </div>
      </Container>
    </div>
  );
}
