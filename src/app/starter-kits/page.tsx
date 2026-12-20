import { notFound } from "next/navigation";
import { Container } from "@/components/ui/Container";
import { Heading } from "@/components/ui/Heading";
import { Stack } from "@/components/ui/Stack";
import { Text } from "@/components/ui/Text";
import { Badge } from "@/components/ui/Badge";
import { starterKitCatalog, starterKitIds } from "@/starter-kits/catalog";
import { StyledLink } from "@/components/ui/StyledLink";

export default function StarterKitsIndex() {
  if (process.env.NODE_ENV === "production") notFound();
  return <main className="starter-kit-index ds-lab-shell"><Container><Stack gap="lg"><Stack gap="sm"><Badge>Showcase interno W8</Badge><Heading level={1}>Starter Kits por intenção, não apenas por setor.</Heading><Text size="lg" muted>Escolha uma base de composição e adapte conteúdo, identidade, SEO e conversão ao briefing real. Todos os kits usam os mesmos contratos do WEB TEMPLATE.</Text></Stack><div className="starter-kit-grid">{starterKitIds.map((id) => { const kit = starterKitCatalog[id]; return <article className="starter-kit-card ds-surface" key={id}><Badge>{kit.theme}</Badge><h2>{kit.name}</h2><p>{kit.description}</p><StyledLink href={`/starter-kits/${id}`} className="ds-button ds-button--secondary">Abrir demonstração</StyledLink></article>; })}</div></Stack></Container></main>;
}

export function generateStaticParams() {
  return starterKitIds.map((kit) => ({ kit }));
}
