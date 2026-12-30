(() => {
  "use strict";

  const config = window.PORTFOLIO_CONFIG || {};
  const placeholderMessage =
    "Este link ainda não foi configurado. Edite o arquivo config.js para adicioná-lo.";

  const isValidValue = (value) =>
    typeof value === "string" && value.trim().length > 0;

  const setTextContent = () => {
    const values = {
      nome: config.nome || "Seu Nome",
      iniciais: config.iniciais || "SN",
      localizacao: config.localizacao || "Brasil",
      emailDisplay: config.email || "seuemail@exemplo.com",
    };

    Object.entries(values).forEach(([key, value]) => {
      document.querySelectorAll(`[data-config="${key}"]`).forEach((element) => {
        element.textContent = value;
      });
    });

    document.title = `Portfólio de Dados | ${values.nome}`;
  };

  const configureLink = (element, value, kind) => {
    if (!isValidValue(value)) {
      element.href = "#contato";
      element.dataset.placeholder = "true";
      element.setAttribute("aria-label", `${element.textContent.trim()} — link a configurar`);
      return;
    }

    const href = kind === "email" ? `mailto:${value.trim()}` : value.trim();
    element.href = href;
    element.removeAttribute("data-placeholder");

    if (kind !== "email") {
      element.target = "_blank";
      element.rel = "noopener noreferrer";
    }
  };

  const configureLinks = () => {
    document.querySelectorAll("[data-link]").forEach((element) => {
      const kind = element.dataset.link;
      configureLink(element, config[kind], kind);
    });

    document.querySelectorAll("[data-project-link]").forEach((element) => {
      const project = element.dataset.projectLink;
      const value = config.projetos?.[project];
      const status = element.parentElement.querySelector("[data-project-status]");

      if (status) {
        const hasLink = isValidValue(value);
        status.hidden = hasLink;
        element.hidden = !hasLink;
        if (!hasLink) return;
      }

      configureLink(element, value, "project");
    });
  };

  const toast = document.querySelector(".toast");
  let toastTimer;

  const showToast = (message) => {
    window.clearTimeout(toastTimer);
    toast.textContent = message;
    toast.classList.add("is-visible");
    toastTimer = window.setTimeout(() => toast.classList.remove("is-visible"), 4200);
  };

  const enablePlaceholderFeedback = () => {
    document.addEventListener("click", (event) => {
      const link = event.target.closest("[data-placeholder='true']");
      if (!link) return;
      event.preventDefault();
      showToast(placeholderMessage);
    });
  };

  const menuButton = document.querySelector(".menu-toggle");
  const navigation = document.querySelector(".site-nav");

  const closeMenu = () => {
    menuButton.setAttribute("aria-expanded", "false");
    menuButton.setAttribute("aria-label", "Abrir menu");
    navigation.classList.remove("is-open");
    document.body.classList.remove("menu-open");
  };

  const enableMobileMenu = () => {
    menuButton.addEventListener("click", () => {
      const isOpen = menuButton.getAttribute("aria-expanded") === "true";
      menuButton.setAttribute("aria-expanded", String(!isOpen));
      menuButton.setAttribute("aria-label", isOpen ? "Abrir menu" : "Fechar menu");
      navigation.classList.toggle("is-open", !isOpen);
      document.body.classList.toggle("menu-open", !isOpen);
    });

    navigation.querySelectorAll("a").forEach((link) => link.addEventListener("click", closeMenu));

    document.addEventListener("keydown", (event) => {
      if (event.key === "Escape") closeMenu();
    });
  };

  const enableHeaderState = () => {
    const header = document.querySelector(".site-header");
    const updateHeader = () => header.classList.toggle("is-scrolled", window.scrollY > 24);
    updateHeader();
    window.addEventListener("scroll", updateHeader, { passive: true });
  };

  const enableReveal = () => {
    const items = document.querySelectorAll(".reveal");

    if (window.matchMedia("(prefers-reduced-motion: reduce)").matches) {
      items.forEach((item) => item.classList.add("is-visible"));
      return;
    }

    const observer = new IntersectionObserver(
      (entries, revealObserver) => {
        entries.forEach((entry) => {
          if (!entry.isIntersecting) return;
          entry.target.classList.add("is-visible");
          revealObserver.unobserve(entry.target);
        });
      },
      { threshold: 0.12, rootMargin: "0px 0px -48px" },
    );

    items.forEach((item, index) => {
      item.style.setProperty("--reveal-delay", `${Math.min(index % 3, 2) * 80}ms`);
      observer.observe(item);
    });
  };

  const enableActiveNavigation = () => {
    const links = [...navigation.querySelectorAll("a[href^='#']")];
    const sections = links
      .map((link) => document.querySelector(link.getAttribute("href")))
      .filter(Boolean);

    const observer = new IntersectionObserver(
      (entries) => {
        entries.forEach((entry) => {
          if (!entry.isIntersecting) return;
          links.forEach((link) => {
            const active = link.getAttribute("href") === `#${entry.target.id}`;
            link.classList.toggle("is-active", active);
            if (active) link.setAttribute("aria-current", "page");
            else link.removeAttribute("aria-current");
          });
        });
      },
      { rootMargin: "-38% 0px -56%", threshold: 0 },
    );

    sections.forEach((section) => observer.observe(section));
  };

  const enablePointerGlow = () => {
    if (!window.matchMedia("(pointer: fine)").matches) return;
    const glow = document.querySelector(".cursor-glow");

    window.addEventListener(
      "pointermove",
      (event) => {
        glow.style.setProperty("--pointer-x", `${event.clientX}px`);
        glow.style.setProperty("--pointer-y", `${event.clientY}px`);
        glow.classList.add("is-visible");
      },
      { passive: true },
    );
  };

  setTextContent();
  configureLinks();
  enablePlaceholderFeedback();
  enableMobileMenu();
  enableHeaderState();
  enableReveal();
  enableActiveNavigation();
  enablePointerGlow();

  document.getElementById("current-year").textContent = new Date().getFullYear();
})();
