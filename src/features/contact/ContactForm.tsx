"use client";

import { useId, useState } from "react";
import { conversionConfig } from "@/config/conversion";
import { trackEvent } from "@/lib/analytics/events";
import { createWhatsAppUrl, getWhatsAppMessage } from "@/lib/conversion/whatsapp";
import { hasFormErrors, validateContactForm } from "@/lib/conversion/validation";
import type { ContactFormProps, ContactFormValues, FormFieldError } from "@/types/conversion";

const initialValues: ContactFormValues = { name: "", email: "", phone: "", service: "", message: "", consent: false };

export function ContactForm({ intent = "contact", whatsappPhone = conversionConfig.whatsapp.phone, title = "Entre em contato", description, serviceOptions = [], requiresConsent = false, consentLabel = "Aceito que estes dados sejam usados para responder ao meu contato." }: ContactFormProps) {
  const [values, setValues] = useState(initialValues);
  const [errors, setErrors] = useState<FormFieldError>({});
  const [status, setStatus] = useState("");
  const [submitting, setSubmitting] = useState(false);
  const formId = useId();

  function update(name: keyof ContactFormValues, value: string | boolean) {
    setValues((current) => ({ ...current, [name]: value }));
    setErrors((current) => ({ ...current, [name]: undefined }));
    if (name === "name" && !status) trackEvent("form_start", { intent });
  }

  function submit(event: React.FormEvent<HTMLFormElement>) {
    event.preventDefault();
    if (submitting) return;
    const nextErrors = validateContactForm(values, intent, requiresConsent);
    setErrors(nextErrors);
    if (hasFormErrors(nextErrors)) {
      trackEvent("form_validation_error", { intent, fields: Object.keys(nextErrors).length });
      setStatus("Revise os campos destacados antes de continuar.");
      return;
    }
    const summary = `Nome: ${values.name}\nServiço: ${values.service || "Não informado"}\nMensagem: ${values.message}`;
    const url = createWhatsAppUrl(whatsappPhone, getWhatsAppMessage(intent, summary));
    if (!url) {
      setStatus("O canal de WhatsApp ainda não foi configurado para este projeto.");
      return;
    }
    setSubmitting(true);
    trackEvent("form_submit_intent", { intent });
    window.open(url, "_blank", "noopener,noreferrer");
    setStatus("A conversa foi preparada. Confirme o envio na janela do WhatsApp.");
    setSubmitting(false);
  }

  const titleId = `${formId}-title`;
  return <section className="conversion-form-shell" aria-labelledby={titleId}>
    <div><h2 id={titleId}>{title}</h2>{description ? <p>{description}</p> : null}</div>
    <form className="contact-form" onSubmit={submit} noValidate>
      <Field idPrefix={formId} label="Nome" name="name" value={values.name} error={errors.name} onChange={(value) => update("name", value)} required />
      <Field idPrefix={formId} label="E-mail" name="email" type="email" value={values.email} error={errors.email} onChange={(value) => update("email", value)} required />
      <Field idPrefix={formId} label="Telefone" name="phone" type="tel" value={values.phone} error={errors.phone} onChange={(value) => update("phone", value)} />
      {serviceOptions.length ? <label className="form-field">Serviço de interesse<select name="service" value={values.service} aria-invalid={Boolean(errors.service)} aria-describedby={errors.service ? `${formId}-service-error` : undefined} onChange={(event) => update("service", event.target.value)}><option value="">Selecione uma opção</option>{serviceOptions.map((service) => <option key={service} value={service}>{service}</option>)}</select>{errors.service ? <ErrorMessage id={`${formId}-service-error`} message={errors.service} /> : null}</label> : null}
      <label className="form-field form-field--full">Mensagem <span aria-hidden="true">*</span><textarea name="message" value={values.message} required maxLength={conversionConfig.forms.maxMessageLength} onChange={(event) => update("message", event.target.value)} aria-invalid={Boolean(errors.message)} aria-describedby={errors.message ? `${formId}-message-error` : undefined} />{errors.message ? <ErrorMessage id={`${formId}-message-error`} message={errors.message} /> : null}</label>
      {requiresConsent ? <label className="form-consent form-field--full"><input type="checkbox" checked={values.consent} aria-invalid={Boolean(errors.consent)} aria-describedby={errors.consent ? `${formId}-consent-error` : undefined} onChange={(event) => update("consent", event.target.checked)} /> <span>{consentLabel}</span>{errors.consent ? <ErrorMessage id={`${formId}-consent-error`} message={errors.consent} /> : null}</label> : null}
      <div className="form-actions form-field--full"><button className="ds-button ds-button--primary" type="submit" disabled={submitting}>{submitting ? "Preparando…" : "Continuar para o WhatsApp"}</button><p className="form-note">Seus dados não são armazenados por este template. O envio será concluído por você no WhatsApp.</p></div>
      {status ? <p className="form-status form-field--full" role="status" aria-live="polite">{status}</p> : null}
    </form>
  </section>;
}

function Field({ idPrefix, label, name, type = "text", value, error, onChange, required = false }: { idPrefix: string; label: string; name: string; type?: string; value: string; error?: string; onChange: (value: string) => void; required?: boolean }) {
  const errorId = `${idPrefix}-${name}-error`;
  return <label className="form-field">{label}{required ? <span aria-hidden="true"> *</span> : null}<input name={name} type={type} value={value} required={required} aria-invalid={Boolean(error)} aria-describedby={error ? errorId : undefined} onChange={(event) => onChange(event.target.value)} />{error ? <ErrorMessage id={errorId} message={error} /> : null}</label>;
}

function ErrorMessage({ id, message }: { id?: string; message: string }) {
  return <span className="form-error" id={id} role="alert">{message}</span>;
}
