import { notFound } from "next/navigation";
import { CTASection } from "@/components/sections/CTASection";
import { SectionFrame } from "@/components/sections/SectionFrame";
import { ContactForm } from "@/features/contact/ContactForm";
import { AnalyticsTestPanel } from "@/features/analytics/AnalyticsTestPanel";
import { WhatsAppButton } from "@/features/whatsapp/WhatsAppButton";
import { Badge } from "@/components/ui/Badge";
import { Text } from "@/components/ui/Text";

const demoPhone = "5511999999999";

export default function ConversionShowcase() {
  if (process.env.NODE_ENV === "production") notFound();

  return <main className="conversion-showcase">
    <SectionFrame eyebrow="Showcase interno" title="Conversão sem backend" description="Demonstração fictícia da infraestrutura W6. O número abaixo é deliberadamente falso e não representa um contato real.">
      <div className="conversion-showcase__intro">
        <Badge>Somente desenvolvimento</Badge>
        <Text muted>O fluxo valida os dados, prepara uma conversa e deixa explícito que o visitante precisa confirmar o envio no WhatsApp.</Text>
        <WhatsAppButton phone={demoPhone} intent="quote" label="Testar CTA de orçamento" />
      </div>
      <div className="conversion-showcase__forms">
        <ContactForm whatsappPhone={demoPhone} intent="contact" title="Contato geral" description="Campos mínimos para iniciar uma conversa." serviceOptions={["Serviço demonstrativo", "Outra necessidade"]} />
        <ContactForm whatsappPhone={demoPhone} intent="appointment" title="Solicitar agendamento" description="O agendamento não é confirmado automaticamente." requiresConsent />
      </div>
    </SectionFrame>
    <SectionFrame title="Analytics em modo de teste" description="Sem adapter configurado, nenhum provedor externo é chamado e nenhum dado pessoal é enviado.">
      <AnalyticsTestPanel />
    </SectionFrame>
    <CTASection title="Integração opcional" description="Substitua o adapter ou conecte um destino externo somente quando houver autorização e infraestrutura para isso." action={{ label: "Voltar ao início", href: "/", trackingId: "conversion-showcase" }} variant="quiet" />
  </main>;
}
