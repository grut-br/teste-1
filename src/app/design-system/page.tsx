import { notFound } from "next/navigation";
import { Badge } from "@/components/ui/Badge";
import { Button } from "@/components/ui/Button";
import { Container } from "@/components/ui/Container";
import { Heading } from "@/components/ui/Heading";
import { Stack } from "@/components/ui/Stack";
import { Surface } from "@/components/ui/Surface";
import { Text } from "@/components/ui/Text";
import { visualIdentities, type VisualThemeId } from "@/config/visual";

const themes = Object.values(visualIdentities);

export default function DesignSystemLab() {
  if (process.env.NODE_ENV === "production") notFound();

  return (
    <main className="ds-lab-shell">
      <Container>
        <Stack gap="lg">
          <Stack gap="sm">
            <Badge>Laboratório de desenvolvimento</Badge>
            <Heading level={1}>Três direções, um mesmo contrato.</Heading>
            <Text size="lg" muted>
              Demonstração fictícia para comparar identidade, densidade, ritmo e
              interação. Esta rota é deliberadamente removida em produção.
            </Text>
          </Stack>
          <div className="ds-theme-grid">
            {themes.map((theme) => (
              <ThemePreview key={theme.id} themeId={theme.id} />
            ))}
          </div>
        </Stack>
      </Container>
    </main>
  );
}

function ThemePreview({ themeId }: { themeId: VisualThemeId }) {
  const theme = visualIdentities[themeId];

  return (
    <article className="ds-theme-preview" data-theme={theme.id}>
      <Stack gap="md">
        <div className="ds-theme-preview__topline">
          <Badge>{theme.name}</Badge>
          <span className="ds-theme-preview__index">0{theme.id === "clinic" ? 1 : theme.id === "editorial" ? 2 : 3}</span>
        </div>
        <Stack gap="sm">
          <Heading level={2}>{theme.direction}</Heading>
          <Text muted>{theme.description}</Text>
        </Stack>
        <Surface tone="raised" className="ds-theme-preview__sample">
          <Stack gap="sm">
            <span className="ds-theme-preview__eyebrow">Mensagem de demonstração</span>
            <Heading level={3}>Escolhas que pertencem a este contexto.</Heading>
            <Text size="sm" muted>
              Tipografia, contraste e espaçamento mudam junto com a direção.
            </Text>
            <Button size="sm">Ação principal</Button>
          </Stack>
        </Surface>
      </Stack>
    </article>
  );
}
