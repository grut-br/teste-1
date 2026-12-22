export function formatBrazilPhone(raw: string): string {
  const digits = raw.replace(/\D/g, "").slice(0, 11);
  if (digits.length === 0) return "";
  if (digits.length <= 2) return `(${digits}`;
  if (digits.length <= 6) return `(${digits.slice(0, 2)}) ${digits.slice(2)}`;
  if (digits.length <= 10) {
    return `(${digits.slice(0, 2)}) ${digits.slice(2, 6)}-${digits.slice(6)}`;
  }
  return `(${digits.slice(0, 2)}) ${digits.slice(2, 7)}-${digits.slice(7)}`;
}

export function extractDigits(value: string): string {
  return value.replace(/\D/g, "");
}

export type LeadFormValues = {
  name: string;
  email: string;
  phone: string;
  profile: string;
  consent: boolean;
};

export type LeadFormErrors = Partial<Record<keyof LeadFormValues, string>>;

const emailPattern = /^[^\s@]+@[^\s@]+\.[^\s@]+$/;

export function validateLeadForm(values: LeadFormValues): LeadFormErrors {
  const errors: LeadFormErrors = {};

  if (values.name.trim().length < 2) {
    errors.name = "Informe seu nome completo.";
  }
  if (!emailPattern.test(values.email.trim())) {
    errors.email = "Informe um e-mail válido.";
  }
  const phoneDigits = extractDigits(values.phone);
  if (phoneDigits.length < 10 || phoneDigits.length > 11) {
    errors.phone = "Informe um WhatsApp válido com DDD.";
  }
  if (!values.profile.trim()) {
    errors.profile = "Selecione seu momento atual.";
  }
  if (!values.consent) {
    errors.consent = "Confirme que entendeu que este envio é demonstrativo.";
  }

  return errors;
}
