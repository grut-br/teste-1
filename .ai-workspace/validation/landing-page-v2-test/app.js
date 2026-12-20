const COUNTRIES = [
  { code: "BR", dial: "+55", label: "BR +55", name: "Brasil" },
  { code: "PT", dial: "+351", label: "PT +351", name: "Portugal" },
  { code: "AO", dial: "+244", label: "AO +244", name: "Angola" },
  { code: "MZ", dial: "+258", label: "MZ +258", name: "Moçambique" },
  { code: "CV", dial: "+238", label: "CV +238", name: "Cabo Verde" },
  { code: "GW", dial: "+245", label: "GW +245", name: "Guiné-Bissau" },
  { code: "ST", dial: "+239", label: "ST +239", name: "São Tomé e Príncipe" },
  { code: "TL", dial: "+670", label: "TL +670", name: "Timor-Leste" },
  { code: "US", dial: "+1", label: "US +1", name: "EUA / Canadá" },
  { code: "GB", dial: "+44", label: "GB +44", name: "Reino Unido" },
  { code: "IE", dial: "+353", label: "IE +353", name: "Irlanda" },
  { code: "ES", dial: "+34", label: "ES +34", name: "Espanha" },
  { code: "FR", dial: "+33", label: "FR +33", name: "França" },
  { code: "IT", dial: "+39", label: "IT +39", name: "Itália" },
  { code: "DE", dial: "+49", label: "DE +49", name: "Alemanha" },
  { code: "CH", dial: "+41", label: "CH +41", name: "Suíça" },
  { code: "BE", dial: "+32", label: "BE +32", name: "Bélgica" },
  { code: "NL", dial: "+31", label: "NL +31", name: "Holanda" },
  { code: "LU", dial: "+352", label: "LU +352", name: "Luxemburgo" },
  { code: "JP", dial: "+81", label: "JP +81", name: "Japão" },
  { code: "AU", dial: "+61", label: "AU +61", name: "Austrália" },
  { code: "AR", dial: "+54", label: "AR +54", name: "Argentina" },
  { code: "BO", dial: "+591", label: "BO +591", name: "Bolívia" },
  { code: "CL", dial: "+56", label: "CL +56", name: "Chile" },
  { code: "CO", dial: "+57", label: "CO +57", name: "Colômbia" },
  { code: "EC", dial: "+593", label: "EC +593", name: "Equador" },
  { code: "PY", dial: "+595", label: "PY +595", name: "Paraguai" },
  { code: "PE", dial: "+51", label: "PE +51", name: "Peru" },
  { code: "UY", dial: "+598", label: "UY +598", name: "Uruguai" },
  { code: "VE", dial: "+58", label: "VE +58", name: "Venezuela" },
  { code: "MX", dial: "+52", label: "MX +52", name: "México" },
  { code: "XX", dial: "+", label: "OUTRO", name: "Outro país" },
];

const PROOF_DETAILS = [
  {
    title: "Slot de Prova Social #01",
    body: "Na página de referência (fabricadelowticket.com/aulao/), o primeiro cartão do carrossel exibe uma captura vertical de notificações de pagamento em grupo no WhatsApp. Neste teste isolado, os prints pessoais de terceiros não foram copiados nem fabricados.",
  },
  {
    title: "Slot de Prova Social #02",
    body: "Espaço equivalente a uma captura de painel de vendas diário compartilhada na comunidade. Mantemos a proporção vertical, a borda escura e a ação de ampliação em modal acessível.",
  },
  {
    title: "Slot de Prova Social #03",
    body: "Espaço equivalente à captura de troca de mensagens entre participantes da comunidade, estruturado em modo demonstrativo para preservar integridade factual.",
  },
  {
    title: "Slot de Prova Social #04",
    body: "Espaço equivalente ao registro visual de primeira compra mencionado na comunidade original. Nenhum nome, valor ou conversa fictícia foi inventado.",
  },
  {
    title: "Slot de Prova Social #05",
    body: "Espaço equivalente a uma captura de acompanhamento de margem/campanha. Permite navegação por setas laterais, rolagem horizontal e teclado.",
  },
  {
    title: "Slot de Prova Social #06",
    body: "A referência original conta com 30 capturas no carrossel horizontal. Aqui exibimos 6 cartões demonstrativos para validar o comportamento responsivo, de foco e de lightbox.",
  },
];

const prefersReducedMotion = window.matchMedia("(prefers-reduced-motion: reduce)");

function formatBrazilianPhone(raw) {
  const digits = raw.replace(/\D/g, "").slice(0, 11);
  if (digits.length <= 2) return digits;
  if (digits.length <= 6) return `(${digits.slice(0, 2)}) ${digits.slice(2)}`;
  if (digits.length <= 10) {
    return `(${digits.slice(0, 2)}) ${digits.slice(2, 6)}-${digits.slice(6)}`;
  }
  return `(${digits.slice(0, 2)}) ${digits.slice(2, 7)}-${digits.slice(7)}`;
}

function populateCountrySelects() {
  const selects = document.querySelectorAll('select[name="ddi"]');
  for (const select of selects) {
    const fragment = document.createDocumentFragment();
    for (const country of COUNTRIES) {
      const option = document.createElement("option");
      option.value = country.dial;
      option.textContent = country.label;
      option.title = country.name;
      if (country.code === "BR") option.selected = true;
      fragment.appendChild(option);
    }
    select.appendChild(fragment);
  }
}

function setupForms() {
  const forms = document.querySelectorAll(".lead-form");
  for (const form of forms) {
    const nameInput = form.querySelector('input[name="nome"]');
    const emailInput = form.querySelector('input[name="email"]');
    const ddiSelect = form.querySelector('select[name="ddi"]');
    const phoneInput = form.querySelector('input[name="whatsapp"]');
    const submitBtn = form.querySelector('button[type="submit"]');
    const alertBox = form.querySelector(".form-alert");
    const wrapper = form.closest(".form-card");
    const successBox = wrapper?.querySelector(".form-success");
    const summaryEl = successBox?.querySelector("[data-success-summary]");
    const resetBtn = successBox?.querySelector("[data-reset-form]");

    const nameError = form.querySelector(`#${nameInput.id}-error`);
    const emailError = form.querySelector(`#${emailInput.id}-error`);
    const phoneError = form.querySelector(`#${phoneInput.id}-error`);

    const clearFieldError = (input, errorEl) => {
      input.setAttribute("aria-invalid", "false");
      if (errorEl) errorEl.textContent = "";
    };

    const setFieldError = (input, errorEl, message) => {
      input.setAttribute("aria-invalid", "true");
      if (errorEl) errorEl.textContent = message;
    };

    const syncPlaceholder = () => {
      if (ddiSelect.value === "+55") {
        phoneInput.placeholder = "(11) 99999-9999";
      } else {
        phoneInput.placeholder = "Número com código de área";
      }
    };

    ddiSelect.addEventListener("change", () => {
      syncPlaceholder();
      if (ddiSelect.value === "+55") {
        phoneInput.value = formatBrazilianPhone(phoneInput.value);
      }
    });

    phoneInput.addEventListener("input", () => {
      clearFieldError(phoneInput, phoneError);
      if (ddiSelect.value === "+55") {
        phoneInput.value = formatBrazilianPhone(phoneInput.value);
      } else {
        phoneInput.value = phoneInput.value.replace(/[^\d\s-]/g, "").slice(0, 18);
      }
    });

    nameInput.addEventListener("input", () => clearFieldError(nameInput, nameError));
    emailInput.addEventListener("input", () => clearFieldError(emailInput, emailError));

    form.addEventListener("submit", (event) => {
      event.preventDefault();
      if (alertBox) {
        alertBox.hidden = true;
        alertBox.textContent = "";
      }

      const nameVal = nameInput.value.trim();
      const emailVal = emailInput.value.trim();
      const digits = phoneInput.value.replace(/\D/g, "");
      let firstInvalid = null;

      if (nameVal.length < 2) {
        setFieldError(nameInput, nameError, "Informe seu primeiro nome (mínimo 2 caracteres).");
        firstInvalid = firstInvalid || nameInput;
      } else {
        clearFieldError(nameInput, nameError);
      }

      if (!/^[^\s@]+@[^\s@]+\.[^\s@]{2,}$/.test(emailVal)) {
        setFieldError(emailInput, emailError, "Informe um e-mail válido.");
        firstInvalid = firstInvalid || emailInput;
      } else {
        clearFieldError(emailInput, emailError);
      }

      const minDigits = ddiSelect.value === "+55" ? 10 : 7;
      if (digits.length < minDigits) {
        setFieldError(
          phoneInput,
          phoneError,
          ddiSelect.value === "+55"
            ? "Informe DDD + número completo (10 ou 11 dígitos)."
            : "Informe um número válido com código de área."
        );
        firstInvalid = firstInvalid || phoneInput;
      } else {
        clearFieldError(phoneInput, phoneError);
      }

      if (firstInvalid) {
        firstInvalid.focus();
        return;
      }

      submitBtn.classList.add("is-loading");
      submitBtn.disabled = true;
      submitBtn.setAttribute("aria-busy", "true");

      window.setTimeout(() => {
        submitBtn.classList.remove("is-loading");
        submitBtn.disabled = false;
        submitBtn.removeAttribute("aria-busy");

        if (emailVal.toLowerCase() === "erro@exemplo.local") {
          if (alertBox) {
            alertBox.textContent =
              "Falha simulada (modo demonstrativo): tente outro e-mail para concluir a validação local.";
            alertBox.hidden = false;
          }
          return;
        }

        if (summaryEl) {
          summaryEl.textContent = `Simulação concluída para ${nameVal} (${ddiSelect.value} ${phoneInput.value}).`;
        }
        form.hidden = true;
        if (successBox) {
          successBox.hidden = false;
          successBox.focus?.();
        }
      }, 650);
    });

    if (resetBtn && successBox) {
      resetBtn.addEventListener("click", () => {
        form.reset();
        ddiSelect.value = "+55";
        syncPlaceholder();
        clearFieldError(nameInput, nameError);
        clearFieldError(emailInput, emailError);
        clearFieldError(phoneInput, phoneError);
        if (alertBox) {
          alertBox.hidden = true;
          alertBox.textContent = "";
        }
        successBox.hidden = true;
        form.hidden = false;
        nameInput.focus();
      });
    }
  }
}

function setupScrollEffects() {
  const progressBar = document.getElementById("scroll-progress");
  const timeline = document.getElementById("stages-timeline");
  const timelineFill = document.getElementById("timeline-fill");
  const stageItems = Array.from(document.querySelectorAll(".stage-item"));
  const mobileSticky = document.getElementById("mobile-sticky-cta");

  const updateScroll = () => {
    const scrollTop = window.scrollY;
    const maxScroll = Math.max(document.documentElement.scrollHeight - window.innerHeight, 1);
    const ratio = Math.min(Math.max(scrollTop / maxScroll, 0), 1);

    if (progressBar) {
      progressBar.style.transform = `scaleX(${ratio.toFixed(4)})`;
    }

    if (timeline && timelineFill) {
      const rect = timeline.getBoundingClientRect();
      const triggerY = window.innerHeight * 0.72;
      const fillRatio = Math.min(Math.max((triggerY - rect.top) / Math.max(rect.height, 1), 0.15), 1);
      timelineFill.style.transform = `scaleY(${fillRatio.toFixed(3)})`;

      stageItems.forEach((item, index) => {
        const threshold = (index + 0.35) / stageItems.length;
        item.classList.toggle("is-lit", fillRatio >= threshold || index < 2);
      });
    }

    if (mobileSticky) {
      mobileSticky.hidden = window.innerWidth > 767;
    }
  };

  window.addEventListener("scroll", updateScroll, { passive: true });
  window.addEventListener("resize", updateScroll, { passive: true });
  updateScroll();

  if (!prefersReducedMotion.matches && "IntersectionObserver" in window) {
    document.documentElement.classList.add("js-anim");
    const revealEls = Array.from(document.querySelectorAll(".reveal"));
    const revealVisibleInView = () => {
      for (const el of revealEls) {
        if (el.classList.contains("is-visible")) continue;
        const rect = el.getBoundingClientRect();
        if (rect.top < window.innerHeight * 0.96) {
          el.classList.add("is-visible");
        }
      }
    };
    const observer = new IntersectionObserver(
      (entries) => {
        for (const entry of entries) {
          if (entry.isIntersecting) {
            entry.target.classList.add("is-visible");
            observer.unobserve(entry.target);
          }
        }
      },
      { threshold: 0.05, rootMargin: "0px 0px -10px 0px" }
    );
    revealEls.forEach((el) => observer.observe(el));
    window.addEventListener("scroll", revealVisibleInView, { passive: true });
    revealVisibleInView();
  }
}

function setupComparisonSlider() {
  const slider = document.getElementById("compare-slider");
  const afterPane = document.getElementById("compare-after");
  const divider = document.getElementById("compare-divider");
  const meterBar = document.getElementById("compare-meter-bar");
  const counter = document.getElementById("compare-counter");

  if (!slider || !afterPane || !divider) return;

  const applyValue = (rawVal) => {
    const val = Math.min(Math.max(Number(rawVal) || 0, 0), 100);
    // Cronologia esquerda → direita: ANTES (obra) à esquerda, HOJE (piscina) à direita
    afterPane.style.clipPath = `inset(0 0 0 ${100 - val}%)`;
    divider.style.left = `${100 - val}%`;
    if (meterBar) meterBar.style.width = `${val}%`;
    if (counter) {
      const kValue = Math.round((val / 100) * 260);
      counter.textContent = `+R$ ${kValue} MIL`;
    }
  };

  slider.addEventListener("input", (event) => {
    applyValue(event.target.value);
  });

  applyValue(slider.value);
}

function setupCarouselAndModal() {
  const track = document.getElementById("carousel-track");
  const prevBtn = document.getElementById("carousel-prev");
  const nextBtn = document.getElementById("carousel-next");
  const modal = document.getElementById("proof-modal");
  const modalTitle = document.getElementById("modal-title");
  const modalBody = document.getElementById("modal-body");
  const modalClose = document.getElementById("modal-close");

  let lastTrigger = null;

  if (track && prevBtn && nextBtn) {
    const step = () => Math.max(266, Math.round(track.clientWidth * 0.65));
    prevBtn.addEventListener("click", () => {
      track.scrollBy({ left: -step(), behavior: prefersReducedMotion.matches ? "auto" : "smooth" });
    });
    nextBtn.addEventListener("click", () => {
      track.scrollBy({ left: step(), behavior: prefersReducedMotion.matches ? "auto" : "smooth" });
    });
  }

  const closeModal = () => {
    if (!modal || modal.hidden) return;
    modal.hidden = true;
    document.body.style.overflow = "";
    if (lastTrigger && typeof lastTrigger.focus === "function") {
      lastTrigger.focus();
    }
  };

  document.querySelectorAll("[data-proof-index]").forEach((card) => {
    card.addEventListener("click", () => {
      const idx = Number(card.getAttribute("data-proof-index"));
      const detail = PROOF_DETAILS[idx];
      if (!detail || !modal || !modalTitle || !modalBody) return;
      lastTrigger = card;
      modalTitle.textContent = detail.title;
      modalBody.textContent = detail.body;
      modal.hidden = false;
      document.body.style.overflow = "hidden";
      modalClose?.focus();
    });
  });

  modalClose?.addEventListener("click", closeModal);
  document.querySelectorAll("[data-close-modal]").forEach((el) => {
    el.addEventListener("click", closeModal);
  });

  document.addEventListener("keydown", (event) => {
    if (event.key === "Escape") {
      closeModal();
      const toast = document.getElementById("ref-toast");
      if (toast && !toast.hidden) toast.hidden = true;
      return;
    }

    if (event.key === "Tab" && modal && !modal.hidden) {
      const focusables = Array.from(
        modal.querySelectorAll('button, [href], input, select, textarea, [tabindex]:not([tabindex="-1"])')
      ).filter((el) => !el.disabled);
      if (focusables.length === 0) return;
      const first = focusables[0];
      const last = focusables[focusables.length - 1];
      if (event.shiftKey && document.activeElement === first) {
        event.preventDefault();
        last.focus();
      } else if (!event.shiftKey && document.activeElement === last) {
        event.preventDefault();
        first.focus();
      } else if (focusables.length === 1) {
        event.preventDefault();
        first.focus();
      }
    }
  });
}

function setupToastAndAudio() {
  const toast = document.getElementById("ref-toast");
  const toastClose = document.getElementById("ref-toast-close");
  const audioBtn = document.getElementById("audio-toggle");

  if (toast && toastClose) {
    toastClose.addEventListener("click", () => {
      toast.hidden = true;
    });
    // Exibir apenas em desktop após breve atraso, sem atrapalhar primeira dobra mobile
    if (window.innerWidth > 980 && !prefersReducedMotion.matches) {
      window.setTimeout(() => {
        toast.hidden = false;
      }, 2400);
    }
  }

  if (audioBtn) {
    audioBtn.addEventListener("click", () => {
      const next = audioBtn.getAttribute("aria-pressed") !== "true";
      audioBtn.setAttribute("aria-pressed", String(next));
      audioBtn.setAttribute(
        "aria-label",
        next
          ? "Silenciar trilha sonora demonstrativa (sem arquivo externo)"
          : "Alternar trilha sonora demonstrativa"
      );
      audioBtn.title = next
        ? "Áudio demonstrativo ativo (nenhum som externo reproduzido)"
        : "Áudio demonstrativo (mutado por padrão)";
    });
  }
}

function setupConstellationCanvas() {
  const canvas = document.getElementById("constellation-canvas");
  if (!canvas || prefersReducedMotion.matches) return;
  const ctx = canvas.getContext("2d");
  if (!ctx) return;

  let width = 0;
  let height = 0;
  let rafId = 0;
  const nodes = [];
  const nodeCount = 34;

  const resize = () => {
    width = canvas.width = window.innerWidth;
    height = canvas.height = window.innerHeight;
  };

  resize();
  window.addEventListener("resize", resize, { passive: true });

  for (let i = 0; i < nodeCount; i += 1) {
    nodes.push({
      x: Math.random() * width,
      y: Math.random() * height,
      vx: (Math.random() - 0.5) * 0.25,
      vy: (Math.random() - 0.5) * 0.25,
      r: 1 + Math.random() * 1.4,
    });
  }

  const draw = () => {
    ctx.clearRect(0, 0, width, height);
    for (let i = 0; i < nodes.length; i += 1) {
      const a = nodes[i];
      a.x += a.vx;
      a.y += a.vy;
      if (a.x < 0 || a.x > width) a.vx *= -1;
      if (a.y < 0 || a.y > height) a.vy *= -1;

      ctx.beginPath();
      ctx.arc(a.x, a.y, a.r, 0, Math.PI * 2);
      ctx.fillStyle = "rgba(255, 85, 0, 0.46)";
      ctx.fill();

      for (let j = i + 1; j < nodes.length; j += 1) {
        const b = nodes[j];
        const dx = a.x - b.x;
        const dy = a.y - b.y;
        const dist = Math.hypot(dx, dy);
        if (dist < 165) {
          ctx.beginPath();
          ctx.moveTo(a.x, a.y);
          ctx.lineTo(b.x, b.y);
          ctx.strokeStyle = `rgba(255, 85, 0, ${(0.18 * (1 - dist / 165)).toFixed(3)})`;
          ctx.lineWidth = 0.8;
          ctx.stroke();
        }
      }
    }
    rafId = window.requestAnimationFrame(draw);
  };

  document.addEventListener("visibilitychange", () => {
    if (document.hidden) {
      window.cancelAnimationFrame(rafId);
    } else {
      rafId = window.requestAnimationFrame(draw);
    }
  });

  rafId = window.requestAnimationFrame(draw);
}

populateCountrySelects();
setupForms();
setupScrollEffects();
setupComparisonSlider();
setupCarouselAndModal();
setupToastAndAudio();
setupConstellationCanvas();
