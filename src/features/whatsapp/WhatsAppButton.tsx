import { createWhatsAppUrl, getWhatsAppMessage } from "@/lib/conversion/whatsapp";
import type { ContactIntent } from "@/config/conversion";
import { TrackedLink } from "@/features/conversion/TrackedLink";

type WhatsAppButtonProps = {
  phone: string;
  intent?: ContactIntent;
  label?: string;
  detail?: string;
  className?: string;
};

export function WhatsAppButton({ phone, intent = "contact", label = "Falar pelo WhatsApp", detail = "", className }: WhatsAppButtonProps) {
  const href = createWhatsAppUrl(phone, getWhatsAppMessage(intent, detail));
  if (!href) return null;
  return <TrackedLink className={`ds-button ds-button--primary ${className ?? ""}`} href={href} target="_blank" rel="noopener noreferrer" event="whatsapp_click" eventProperties={{ intent }}>{label}</TrackedLink>;
}
