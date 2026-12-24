// Run before styles and page rendering so contact links land at the form.
(() => {
  const root = document.documentElement;
  const navigation = performance.getEntriesByType("navigation")[0];
  const freshNavigation = !navigation || navigation.type === "navigate";
  if (!freshNavigation) return;

  try {
    if (document.referrer && new URL(document.referrer).origin === location.origin) {
      root.classList.add("internal-arrival");
    }
  } catch {
    // A missing or invalid referrer needs no special handling.
  }

  if (location.pathname !== "/" || location.hash !== "#contact") return;
  root.classList.add("contact-arrival");
  let interacted = false;
  const markInteraction = () => { interacted = true; };
  for (const event of ["wheel", "touchstart", "pointerdown", "keydown"]) {
    window.addEventListener(event, markInteraction, { once: true, passive: true });
  }
  const goToContact = () => {
    const contact = document.getElementById("contact");
    if (contact && !interacted) contact.scrollIntoView({ behavior: "instant", block: "start" });
  };
  document.addEventListener("DOMContentLoaded", goToContact, { once: true });
  window.addEventListener("load", () => {
    goToContact();
    requestAnimationFrame(() => requestAnimationFrame(() => root.classList.remove("contact-arrival")));
  }, { once: true });
})();
