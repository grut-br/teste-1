import type { ContactIntent } from "@/config/conversion";

export type ContactFormValues = {
  name: string;
  email: string;
  phone: string;
  service: string;
  message: string;
  consent: boolean;
};

export type FormFieldError = Partial<Record<keyof ContactFormValues, string>>;

export type ContactFormProps = {
  intent?: ContactIntent;
  whatsappPhone?: string;
  title?: string;
  description?: string;
  serviceOptions?: string[];
  requiresConsent?: boolean;
  consentLabel?: string;
};
