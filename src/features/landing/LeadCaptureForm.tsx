"use client";

import { useId, useState } from "react";
import {
  formatBrazilPhone,
  validateLeadForm,
  type LeadFormErrors,
  type LeadFormValues,
} from "@/lib/conversion/phone-mask";
import { trackEvent } from "@/lib/analytics/events";

type LeadCaptureFormProps = {
  id?: string;
  title: string;
  description: string;
  profileOptions: string[];
  submitLabel?: string;
  variant?: "hero" | "cta";
};

type FormStatus = "idle" | "loading" | "success" | "error";

const initialValues: LeadFormValues = {
  name: "",
  email: "",
  phone: "",
  profile: "",
  consent: false,
};

export function LeadCaptureForm({
  id,
  title,
  description,
  profileOptions,
  submitLabel = "Garantir vaga demonstrativa",
  variant = "hero",
}: LeadCaptureFormProps) {
  const formUid = useId();
  const [values, setValues] = useState<LeadFormValues>(initialValues);
  const [errors, setErrors] = useState<LeadFormErrors>({});
  const [status, setStatus] = useState<FormStatus>("idle");
  const [statusMessage, setStatusMessage] = useState("");
  const [submittedName, setSubmittedName] = useState("");

  function updateField<K extends keyof LeadFormValues>(
    field: K,
    value: LeadFormValues[K],
  ) {
    setValues((prev) => ({ ...prev, [field]: value }));
    setErrors((prev) => ({ ...prev, [field]: undefined }));
    if (status === "error") {
      setStatus("idle");
      setStatusMessage("");
    }
  }

  function handleSubmit(event: React.FormEvent<HTMLFormElement>) {
    event.preventDefault();
    if (status === "loading") return;

    const nextErrors = validateLeadForm(values);
    setErrors(nextErrors);

    if (Object.keys(nextErrors).length > 0) {
      setStatus("error");
      setStatusMessage("Revise os campos destacados antes de continuar.");
      trackEvent("form_validation_error", {
        form: variant,
        fields: Object.keys(nextErrors).length,
      });
      return;
    }

    setStatus("loading");
    setStatusMessage("Validando inscrição demonstrativa…");
    trackEvent("form_submit_intent", { form: variant });

    window.setTimeout(() => {
      setSubmittedName(values.name.trim().split(/\s+/)[0] ?? "visitante");
      setStatus("success");
      setStatusMessage(
        "Simulação concluída com sucesso. Nenhum dado foi enviado ou armazenado.",
      );
      setValues(initialValues);
    }, 550);
  }

  function resetSimulation() {
    setStatus("idle");
    setStatusMessage("");
    setErrors({});
    setSubmittedName("");
  }

  const titleId = `${formUid}-title`;
  const descId = `${formUid}-desc`;
  const isBusy = status === "loading";

  return (
    <div
      id={id}
      className={`lp-form-card lp-form-card--${variant}`}
      aria-labelledby={titleId}
      aria-describedby={descId}
    >
      <div className="lp-form-card__header">
        <h2 id={titleId} className="lp-form-card__title">
          {title}
        </h2>
        <p id={descId} className="lp-form-card__desc">
          {description}
        </p>
      </div>

      {status === "success" ? (
        <div className="lp-form-success" role="status" aria-live="polite">
          <span className="lp-form-success__tag">MODO DEMONSTRATIVO</span>
          <h3>Tudo certo, {submittedName}!</h3>
          <p>{statusMessage}</p>
          <button
            type="button"
            className="ds-button ds-button--quiet ds-button--sm"
            onClick={resetSimulation}
          >
            Fazer nova simulação
          </button>
        </div>
      ) : (
        <form className="lp-form" onSubmit={handleSubmit} noValidate>
          <div className="lp-field">
            <label htmlFor={`${formUid}-name`}>
              Nome completo <span aria-hidden="true">*</span>
            </label>
            <input
              id={`${formUid}-name`}
              name="name"
              type="text"
              autoComplete="name"
              placeholder="Ex.: Ana Souza"
              value={values.name}
              disabled={isBusy}
              required
              aria-invalid={Boolean(errors.name)}
              aria-describedby={errors.name ? `${formUid}-name-err` : undefined}
              onChange={(e) => updateField("name", e.target.value)}
            />
            {errors.name ? (
              <span
                id={`${formUid}-name-err`}
                className="lp-field__error"
                role="alert"
              >
                {errors.name}
              </span>
            ) : null}
          </div>

          <div className="lp-field">
            <label htmlFor={`${formUid}-email`}>
              E-mail <span aria-hidden="true">*</span>
            </label>
            <input
              id={`${formUid}-email`}
              name="email"
              type="email"
              autoComplete="email"
              placeholder="voce@exemplo.com"
              value={values.email}
              disabled={isBusy}
              required
              aria-invalid={Boolean(errors.email)}
              aria-describedby={
                errors.email ? `${formUid}-email-err` : undefined
              }
              onChange={(e) => updateField("email", e.target.value)}
            />
            {errors.email ? (
              <span
                id={`${formUid}-email-err`}
                className="lp-field__error"
                role="alert"
              >
                {errors.email}
              </span>
            ) : null}
          </div>

          <div className="lp-field">
            <label htmlFor={`${formUid}-phone`}>
              WhatsApp <span aria-hidden="true">*</span>
            </label>
            <input
              id={`${formUid}-phone`}
              name="phone"
              type="tel"
              inputMode="tel"
              autoComplete="tel"
              placeholder="(11) 99999-9999"
              value={values.phone}
              disabled={isBusy}
              required
              aria-invalid={Boolean(errors.phone)}
              aria-describedby={
                errors.phone ? `${formUid}-phone-err` : undefined
              }
              onChange={(e) =>
                updateField("phone", formatBrazilPhone(e.target.value))
              }
            />
            {errors.phone ? (
              <span
                id={`${formUid}-phone-err`}
                className="lp-field__error"
                role="alert"
              >
                {errors.phone}
              </span>
            ) : null}
          </div>

          <div className="lp-field">
            <label htmlFor={`${formUid}-profile`}>
              Seu momento atual <span aria-hidden="true">*</span>
            </label>
            <select
              id={`${formUid}-profile`}
              name="profile"
              value={values.profile}
              disabled={isBusy}
              required
              aria-invalid={Boolean(errors.profile)}
              aria-describedby={
                errors.profile ? `${formUid}-profile-err` : undefined
              }
              onChange={(e) => updateField("profile", e.target.value)}
            >
              <option value="">Selecione uma opção</option>
              {profileOptions.map((option) => (
                <option key={option} value={option}>
                  {option}
                </option>
              ))}
            </select>
            {errors.profile ? (
              <span
                id={`${formUid}-profile-err`}
                className="lp-field__error"
                role="alert"
              >
                {errors.profile}
              </span>
            ) : null}
          </div>

          <div className="lp-consent">
            <input
              id={`${formUid}-consent`}
              name="consent"
              type="checkbox"
              checked={values.consent}
              disabled={isBusy}
              aria-invalid={Boolean(errors.consent)}
              aria-describedby={
                errors.consent ? `${formUid}-consent-err` : undefined
              }
              onChange={(e) => updateField("consent", e.target.checked)}
            />
            <label htmlFor={`${formUid}-consent`}>
              Estou ciente de que este formulário é apenas demonstrativo e não
              envia dados externos.
            </label>
          </div>
          {errors.consent ? (
            <span
              id={`${formUid}-consent-err`}
              className="lp-field__error"
              role="alert"
            >
              {errors.consent}
            </span>
          ) : null}

          <button
            type="submit"
            className="lp-submit-button"
            disabled={isBusy}
            aria-busy={isBusy}
          >
            {isBusy ? "Processando simulação…" : submitLabel}
          </button>

          {status === "error" && statusMessage ? (
            <p className="lp-form-status lp-form-status--error" role="alert">
              {statusMessage}
            </p>
          ) : null}

          <p className="lp-form-footnote">
            Ambiente local de validação · Sem backend · Sem spam
          </p>
        </form>
      )}
    </div>
  );
}
