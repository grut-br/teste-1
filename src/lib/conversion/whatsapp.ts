import { conversionConfig, type ContactIntent } from "@/config/conversion";

const MAX_MESSAGE_LENGTH = 1024;

export function normalizeWhatsAppPhone(phone: string) {
  const normalized = phone.replace(/\D/g, "");
  return /^\d{7,15}$/.test(normalized) ? normalized : null;
}

export function getWhatsAppMessage(intent: ContactIntent = "contact", detail = "") {
  const base = conversionConfig.whatsapp.messages[intent] || conversionConfig.whatsapp.defaultMessage;
  const tag = conversionConfig.whatsapp.projectTag ? `\nRef: ${conversionConfig.whatsapp.projectTag}` : "";
  const safeDetail = detail.replace(/[\u0000-\u001F\u007F]/g, " ").trim().slice(0, MAX_MESSAGE_LENGTH);
  return `${base}${safeDetail ? `\n${safeDetail}` : ""}${tag}`.slice(0, MAX_MESSAGE_LENGTH);
}

export function createWhatsAppUrl(phone: string, message: string) {
  const normalized = normalizeWhatsAppPhone(phone);
  if (!normalized) return null;
  return `https://wa.me/${normalized}?text=${encodeURIComponent(message.slice(0, MAX_MESSAGE_LENGTH))}`;
}

export function createConfiguredWhatsAppUrl(intent: ContactIntent = "contact", detail = "") {
  return createWhatsAppUrl(conversionConfig.whatsapp.phone, getWhatsAppMessage(intent, detail));
}
