import { conversionConfig, type ContactIntent } from "@/config/conversion";
import type { ContactFormValues, FormFieldError } from "@/types/conversion";

const emailPattern = /^[^\s@]+@[^\s@]+\.[^\s@]+$/;
const phonePattern = /^[+\d\s().-]{7,20}$/;

export function validateContactForm(values: ContactFormValues, intent: ContactIntent = "contact", requiresConsent = false): FormFieldError {
  const errors: FormFieldError = {};
  if (values.name.trim().length < 2) errors.name = "Informe seu nome.";
  if (!emailPattern.test(values.email.trim())) errors.email = "Informe um e-mail válido.";
  if (conversionConfig.forms.phoneRequiredFor.includes(intent) && !values.phone.trim()) errors.phone = "Informe seu telefone.";
  if (values.phone.trim() && !phonePattern.test(values.phone.trim())) errors.phone = "Informe um telefone válido.";
  if (values.service.trim().length > 120) errors.service = "Use até 120 caracteres.";
  if (values.message.trim().length < 10) errors.message = "Escreva uma mensagem com pelo menos 10 caracteres.";
  if (values.message.length > conversionConfig.forms.maxMessageLength) errors.message = `Use até ${conversionConfig.forms.maxMessageLength} caracteres.`;
  if (requiresConsent && !values.consent) errors.consent = "É necessário aceitar o uso destes dados para contato.";
  return errors;
}

export function hasFormErrors(errors: FormFieldError) {
  return Object.keys(errors).length > 0;
}
