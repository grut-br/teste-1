import { Container } from "@/components/ui/Container";
import { Heading } from "@/components/ui/Heading";
import { Stack } from "@/components/ui/Stack";
import { StyledLink } from "@/components/ui/StyledLink";
import { Text } from "@/components/ui/Text";
import type { ActionLink, HeroContent } from "@/types/sections";

type HeroProps = HeroContent & { variant?: "centered" | "split" | "editorial" | "graphic" };

export function Hero({ eyebrow, title, description, actions = [], media, complement, variant = "split" }: HeroProps) {
  return (
    <section className={`hero hero--${variant}`}>
      <Container>
        <div className="hero__grid">
          <Stack gap="md">
            {eyebrow ? <span className="section-eyebrow">{eyebrow}</span> : null}
            <Heading level={1}>{title}</Heading>
            {description ? <Text size="lg" muted>{description}</Text> : null}
            {actions.length ? <ActionLinks actions={actions} /> : null}
            {complement ? <div className="hero__complement">{complement}</div> : null}
          </Stack>
          {media ? <div className="hero__media">{media}</div> : null}
        </div>
      </Container>
    </section>
  );
}

function ActionLinks({ actions }: { actions: ActionLink[] }) {
  return <div className="action-links">{actions.map((action) => <StyledLink key={action.href} className={`ds-button ds-button--${action.variant ?? "primary"}`} href={action.href}>{action.label}</StyledLink>)}</div>;
}
