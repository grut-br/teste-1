"use client";

import { useState } from "react";
import { trackEvent } from "@/lib/analytics/events";

export function AnalyticsTestPanel() {
  const [lastEvent, setLastEvent] = useState("Nenhum evento enviado");

  function sendTestEvent() {
    const sent = trackEvent("cta_click", { location: "conversion-showcase", intent: "demo" });
    setLastEvent(
      sent
        ? "cta_click enviado em modo de demonstração"
        : "Evento bloqueado: analytics desabilitado ou sem consentimento"
    );
  }

  return <div className="analytics-test-panel"><button className="ds-button ds-button--quiet" type="button" onClick={sendTestEvent}>Testar evento seguro</button><span role="status" aria-live="polite">{lastEvent}</span></div>;
}
