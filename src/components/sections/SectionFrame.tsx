import type { ReactNode } from "react";
import { Container } from "@/components/ui/Container";
import { Heading } from "@/components/ui/Heading";
import { Stack } from "@/components/ui/Stack";
import { Text } from "@/components/ui/Text";

type SectionFrameProps = {
  eyebrow?: string;
  title?: string;
  description?: string;
  children: ReactNode;
  className?: string;
};

export function SectionFrame({ eyebrow, title, description, children, className }: SectionFrameProps) {
  return (
    <section className={`site-section ${className ?? ""}`}>
      <Container>
        <Stack gap="lg">
          {eyebrow || title || description ? <Stack gap="sm">
            {eyebrow ? <span className="section-eyebrow">{eyebrow}</span> : null}
            {title ? <Heading level={2}>{title}</Heading> : null}
            {description ? <Text size="lg" muted>{description}</Text> : null}
          </Stack> : null}
          {children}
        </Stack>
      </Container>
    </section>
  );
}
