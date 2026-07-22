document.addEventListener("DOMContentLoaded", () => {
  const selectors = [
    "main section",
    ".hero",
    ".hero-content",
    ".hero-text",
    ".hero-image",
    ".section-title",
    ".section-subtitle",
    ".products-grid",
    ".product-card",
    ".promotion-card",
    ".promo-content",
    ".promo-image",
    ".about-content",
    ".about-text",
    ".about-image",
    ".values-grid",
    ".value-card",
    ".features-grid",
    ".feature-card",
    ".contact-content",
    ".contact-info",
    ".contact-form",
    ".map-container",
    ".cta-section",
    ".footer-content",
    ".footer-column"
  ];

  const elements = document.querySelectorAll(selectors.join(","));

  elements.forEach((element, index) => {
    if (!element.hasAttribute("data-animate")) {
      element.setAttribute("data-animate", "fade-up");
    }

    element.style.setProperty("--animation-delay", `${(index % 6) * 80}ms`);
  });

  const observer = new IntersectionObserver(
    (entries, currentObserver) => {
      entries.forEach((entry) => {
        if (!entry.isIntersecting) return;

        entry.target.classList.add("is-visible");

        // Se anima una sola vez.
        currentObserver.unobserve(entry.target);
      });
    },
    {
      threshold: 0.12,
      rootMargin: "0px 0px -70px 0px"
    }
  );

  elements.forEach((element) => observer.observe(element));
});