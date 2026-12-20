import { Badge } from "@/components/ui/Badge";
import { Button } from "@/components/ui/Button";
import { Container } from "@/components/ui/Container";
import { Heading } from "@/components/ui/Heading";
import { Stack } from "@/components/ui/Stack";
import { Surface } from "@/components/ui/Surface";
import { Text } from "@/components/ui/Text";
import type { Metadata } from "next";
import { createPageMetadata } from "@/lib/seo/metadata";

export const metadata: Metadata = createPageMetadata({
  path: "/",
  description: "Base modular para sites institucionais e landing pages.",
});

export default function HomePage() {
  return (
    <main className="ds-page-shell">
      <Container>
        <Stack gap="lg">
          <Badge>Fundação visual</Badge>
          <Stack gap="sm">
            <Heading level={1}>Uma base que muda de voz sem perder clareza.</Heading>
            <Text size="lg" muted>
              Tokens semânticos e componentes pequenos para criar identidades
              próprias, sem reconstruir a arquitetura a cada cliente.
            </Text>
          </Stack>
          <div className="ds-action-row">
            <Button>Explorar a base</Button>
            <Button variant="quiet">Conhecer os princípios</Button>
          </div>
          <Surface as="article" tone="raised" className="ds-intro-card">
            <Stack gap="sm">
              <Heading level={2}>Sistema adaptativo</Heading>
              <Text muted>
                A identidade ativa vive em uma configuração central e altera
                tipografia, ritmo, superfícies e estados sem duplicar a aplicação.
              </Text>
            </Stack>
          </Surface>
        </Stack>
      </Container>
    </main>
  );
}
