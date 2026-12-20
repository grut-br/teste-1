export type ContactIntent = "contact" | "quote" | "appointment" | "service";

export type AnalyticsConfig = {
  enabled: boolean;
  provider: "none" | "custom";
  requiresConsent: boolean;
  testMode: boolean;
};

export const conversionConfig = {
  whatsapp: {
    phone: process.env.NEXT_PUBLIC_WHATSAPP_NUMBER || "",
    defaultMessage: "Olá! Gostaria de saber mais informações.",
    messages: {
      contact: "Olá! Gostaria de entrar em contato.",
      quote: "Olá! Gostaria de solicitar um orçamento.",
      appointment: "Olá! Gostaria de solicitar um agendamento.",
      service: "Olá! Gostaria de saber mais sobre este serviço.",
    } satisfies Record<ContactIntent, string>,
    projectTag: "",
  },
  forms: {
    maxMessageLength: 1000,
    phoneRequiredFor: [] as ContactIntent[],
  },
  analytics: {
    enabled: false,
    provider: "none" as const,
    requiresConsent: true,
    testMode: false,
  } satisfies AnalyticsConfig,
};
