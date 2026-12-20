import { notFound } from "next/navigation";
import { Footer } from "@/components/layout/Footer";
import { Header } from "@/components/layout/Header";
import { AboutSection } from "@/components/sections/AboutSection";
import { CTASection } from "@/components/sections/CTASection";
import { FAQSection } from "@/components/sections/FAQSection";
import { FeatureGrid } from "@/components/sections/FeatureGrid";
import { GallerySection } from "@/components/sections/GallerySection";
import { Hero } from "@/components/sections/Hero";
import { ProcessSteps } from "@/components/sections/ProcessSteps";
import { StatsSection } from "@/components/sections/StatsSection";
import { TestimonialGrid } from "@/components/sections/TestimonialGrid";
import { Badge } from "@/components/ui/Badge";
import { Surface } from "@/components/ui/Surface";

export default function ComponentShowcase() {
  if (process.env.NODE_ENV === "production") notFound();

  return (
    <div className="component-showcase">
      <Header brand="WEB TEMPLATE" links={[{ label: "Seções", href: "#sections", active: true }, { label: "Princípios", href: "#principles" }]} action={{ label: "Usar composição", href: "#cta" }} />
      <main>
        <Hero
          variant="split"
          eyebrow="Showcase de desenvolvimento"
          title="Estruturas que deixam espaço para uma ideia própria."
          description="Uma página de demonstração fictícia para avaliar como as mesmas estruturas mudam de ritmo, densidade e intenção conforme os tokens da identidade."
          actions={[{ label: "Ver as seções", href: "#sections" }, { label: "Ler a documentação", href: "#principles", variant: "quiet" }]}
          media={<div className="showcase-media"><span>mídia opcional</span><strong>Composição aberta</strong></div>}
          complement={<Badge>Conteúdo demonstrativo — não representa cliente real</Badge>}
        />
        <div id="sections">
          <AboutSection title="Uma estrutura, vários contextos." description="A biblioteca separa finalidade e apresentação. O mesmo contrato pode receber uma grade de serviços, uma narrativa editorial ou uma composição mais compacta sem exigir uma nova arquitetura." facts={[{ label: "Componentes de navegação", value: "03" }, { label: "Famílias de seções", value: "09" }]} />
          <FeatureGrid title="Capacidades em blocos" description="Cards são uma opção, não uma obrigação: a variante editorial muda o ritmo sem alterar a informação." variant="editorial" items={[{ eyebrow: "01", title: "Estrutura clara", description: "Contratos tipados mantêm títulos, descrições e ações fáceis de compor." }, { eyebrow: "02", title: "Conteúdo flexível", description: "Itens podem variar em quantidade e permanecer legíveis em diferentes larguras." }, { eyebrow: "03", title: "Identidade livre", description: "Tokens do projeto definem a voz; a seção preserva sua finalidade." }, { eyebrow: "04", title: "Pronto para evoluir", description: "Integrações futuras entram nos pontos certos, sem contaminar a apresentação." }]} />
          <ProcessSteps title="Da intenção à composição" steps={[{ title: "Escolha a finalidade", description: "Defina o que a pessoa precisa entender ou fazer nesta parte da página." }, { title: "Modele o conteúdo", description: "Passe dados locais tipados, com opcionais explícitos e sem texto escondido no componente." }, { title: "Ajuste a direção", description: "Use os tokens e a variante que melhor servem ao briefing, não um preset obrigatório." }]} />
          <StatsSection title="Exemplos de credibilidade estrutural" items={[{ value: "03", label: "identidades no laboratório" }, { value: "09", label: "famílias de seções" }, { value: "0", label: "integrações obrigatórias" }, { value: "100%", label: "conteúdo fictício nesta página" }]} />
          <TestimonialGrid title="Vozes de demonstração" items={[{ quote: "O conteúdo é claramente fictício e serve apenas para testar hierarquia, comprimento e contraste.", name: "Pessoa demonstrativa", role: "Exemplo de cargo" }, { quote: "A seção acomoda textos curtos ou longos sem depender de uma composição rígida.", name: "Perfil de exemplo", role: "Conteúdo de laboratório" }, { quote: "A biblioteca ajuda a começar rápido sem fazer todas as marcas parecerem iguais.", name: "Cliente fictício", role: "Demonstração de uso" }]} />
          <FAQSection title="Perguntas sobre a composição" items={[{ question: "Posso usar a seção sem imagem?", answer: "Sim. Mídia é opcional nos contratos que a suportam; o layout deve continuar completo sem um espaço vazio." }, { question: "As variantes definem a identidade do cliente?", answer: "Não. Elas descrevem composição e densidade. Cores, tipo, bordas e superfícies vêm dos tokens do projeto." }, { question: "Existe formulário nesta demonstração?", answer: "Não. Os pontos de CTA são visuais nesta sprint; formulários e integrações pertencem à W6." }]} />
          <GallerySection title="Mídia como composição" variant="feature" items={[{ label: "Imagem principal", description: "Placeholder deliberado para um asset aprovado." }, { label: "Detalhe de apoio", description: "A proporção pode variar pelo contexto." }, { label: "Textura da marca", description: "Nenhuma imagem real é inventada." }]} />
          <CTASection title="Uma próxima ação, sem lógica acoplada." description="A seção entrega hierarquia e ponto de integração. O destino real pertence ao projeto que a compor." action={{ label: "Definir destino", href: "#principles" }} />
        </div>
        <section id="principles" className="showcase-principles">
          <div className="ds-container">
            <Surface tone="raised" className="showcase-principles__card">
              <Badge>Critério de composição</Badge>
              <p>Reutilize a estrutura quando ela resolver o mesmo problema. Crie algo novo quando o conteúdo, a hierarquia ou a interação forem realmente diferentes.</p>
            </Surface>
          </div>
        </section>
      </main>
      <Footer brand="WEB TEMPLATE" description="Showcase interno com conteúdo fictício." groups={[{ title: "Biblioteca", links: [{ label: "Seções", href: "#sections" }, { label: "Princípios", href: "#principles" }] }, { title: "Projeto", links: [{ label: "Design System", href: "/design-system" }] }]} contact={{ label: "Contato demonstrativo", href: "mailto:demo@example.com" }} legal={[{ label: "Uso interno", href: "#principles" }]} />
    </div>
  );
}
