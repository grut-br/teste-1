(function initVerdantiaLanding() {
  const menuButton = document.getElementById("menu-toggle");
  const primaryNav = document.getElementById("primary-nav");

  if (menuButton && primaryNav) {
    const closeMenu = () => {
      primaryNav.classList.remove("is-open");
      menuButton.setAttribute("aria-expanded", "false");
      menuButton.setAttribute("aria-label", "Abrir menu de navegação");
    };

    menuButton.addEventListener("click", () => {
      const isOpen = primaryNav.classList.toggle("is-open");
      menuButton.setAttribute("aria-expanded", isOpen ? "true" : "false");
      menuButton.setAttribute(
        "aria-label",
        isOpen ? "Fechar menu de navegação" : "Abrir menu de navegação",
      );
    });

    primaryNav.querySelectorAll("a").forEach((link) => {
      link.addEventListener("click", closeMenu);
    });

    document.addEventListener("keydown", (event) => {
      if (event.key === "Escape" && primaryNav.classList.contains("is-open")) {
        closeMenu();
        menuButton.focus();
      }
    });
  }

  const form = document.getElementById("diagnostic-form");
  const feedback = document.getElementById("form-feedback");

  if (!(form instanceof HTMLFormElement) || !feedback) {
    return;
  }

  const validators = [
    {
      id: "contact-name",
      errorId: "contact-name-error",
      validate: (value) =>
        value.trim().length >= 2
          ? ""
          : "Informe seu nome ou cargo com pelo menos 2 caracteres.",
    },
    {
      id: "contact-email",
      errorId: "contact-email-error",
      validate: (value) =>
        /^[^\s@]+@[^\s@]+\.[^\s@]+$/.test(value.trim())
          ? ""
          : "Informe um e-mail corporativo válido.",
    },
    {
      id: "facility-type",
      errorId: "facility-type-error",
      validate: (value) =>
        value.trim().length > 0 ? "" : "Selecione o tipo de edificação.",
    },
    {
      id: "hvac-system",
      errorId: "hvac-system-error",
      validate: (value) =>
        value.trim().length > 0 ? "" : "Selecione o sistema de climatização principal.",
    },
  ];

  function validateField(rule) {
    const input = document.getElementById(rule.id);
    const errorEl = document.getElementById(rule.errorId);
    if (
      !(
        input instanceof HTMLInputElement ||
        input instanceof HTMLSelectElement
      ) ||
      !errorEl
    ) {
      return null;
    }

    const message = rule.validate(input.value);
    if (message) {
      input.setAttribute("aria-invalid", "true");
      errorEl.textContent = message;
      errorEl.hidden = false;
      return input;
    }

    input.removeAttribute("aria-invalid");
    errorEl.textContent = "";
    errorEl.hidden = true;
    return null;
  }

  validators.forEach((rule) => {
    const el = document.getElementById(rule.id);
    if (el) {
      el.addEventListener("change", () => validateField(rule));
      el.addEventListener("blur", () => validateField(rule));
    }
  });

  form.addEventListener("submit", (event) => {
    event.preventDefault();
    feedback.hidden = true;
    feedback.textContent = "";

    let firstInvalid = null;
    for (const rule of validators) {
      const invalidField = validateField(rule);
      if (invalidField && !firstInvalid) {
        firstInvalid = invalidField;
      }
    }

    if (firstInvalid) {
      firstInvalid.focus();
      return;
    }

    const nameInput = document.getElementById("contact-name");
    const senderName =
      nameInput instanceof HTMLInputElement ? nameInput.value.trim() : "gestor";

    feedback.textContent = `Solicitação demonstrativa registrada localmente para ${senderName}. Por ser um piloto fictício, nenhum dado foi enviado a servidores externos.`;
    feedback.hidden = false;
    form.reset();
  });
})();
