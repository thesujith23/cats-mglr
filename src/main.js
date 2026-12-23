import "@fontsource-variable/bricolage-grotesque";
import "@fontsource-variable/manrope";

import { characterArt, serviceArt, productArt } from "./art.js";
import { initHeroScene } from "./scene.js";
import { initRefillScene } from "./refillScene.js";

const $ = (selector, scope = document) => scope.querySelector(selector);
const $$ = (selector, scope = document) => Array.from(scope.querySelectorAll(selector));
const reducedMotion = window.matchMedia("(prefers-reduced-motion: reduce)").matches;

const icon = (name) =>
  `<svg class="icon" aria-hidden="true"><use href="#i-${name}"></use></svg>`;

/* ------------------------------------------------------------------ */
/*  1. Inject hand-drawn artwork                                       */
/* ------------------------------------------------------------------ */

const PRODUCT_PHOTOS = {
  laptop: { src: "/img/product-laptop.jpg", alt: "A modern business laptop on a clean studio background" },
  desktop: { src: "/img/product-desktop.jpg", alt: "A desktop workstation with monitor, tower, keyboard and mouse" },
  "printer-laser": { src: "/img/product-printer-laser.jpg", alt: "A compact laser printer" },
  "printer-aio": { src: "/img/product-printer-aio.jpg", alt: "An inkjet all-in-one printer" },
  "cart-original": { src: "/img/cart-original.jpg", alt: "A brand-new toner cartridge in a sealed box" },
  "cart-compatible": { src: "/img/cart-compatible.jpg", alt: "A new compatible toner cartridge" },
  "cart-refilled": { src: "/img/cart-refilled.jpg", alt: "A refilled toner cartridge on a refill workshop bench" },
  drum: { src: "/img/product-drum.jpg", alt: "A printer drum unit and fuser assembly with rollers" },
  ram: { src: "/img/product-ram.jpg", alt: "RAM memory modules and an SSD drive" },
  battery: { src: "/img/product-battery.jpg", alt: "A laptop battery, replacement screen panel, keyboard and charger" },
  accessories: { src: "/img/product-accessories.jpg", alt: "A monitor, keyboard, mouse, docking station, router, UPS and cables" },
};

function injectArt() {
  $$("[data-character-art]").forEach((node) => {
    const art = characterArt[node.dataset.characterArt];
    if (art) node.innerHTML = art;
  });

  $$("[data-art]").forEach((node) => {
    const photo = PRODUCT_PHOTOS[node.dataset.art];
    if (photo) {
      node.innerHTML = `<img class="product__photo" src="${photo.src}" alt="${photo.alt}" width="1000" height="743" loading="lazy" decoding="async" />`;
      return;
    }
    const art = productArt[node.dataset.art];
    if (art) node.innerHTML = art;
  });
}

/* ------------------------------------------------------------------ */
/*  2. Header, mobile menu, scroll progress and parallax               */
/* ------------------------------------------------------------------ */

const header = $("#site-header");
const navToggle = $(".nav-toggle");
const mobileMenu = $("#mobile-menu");
const progressFill = $("#scroll-progress-fill");
const parallaxItems = $$("[data-parallax]");
const navItems = $$(".primary-nav a[href^='#']")
  .map((link) => ({
    link,
    section: document.getElementById(link.getAttribute("href").slice(1)),
  }))
  .filter((item) => item.section);

function docTop(el) {
  let top = 0;
  let node = el;
  while (node) {
    top += node.offsetTop || 0;
    node = node.offsetParent;
  }
  return top;
}

function closeMenu({ returnFocus = false } = {}) {
  if (!navToggle || !mobileMenu) return;
  const isOpen = navToggle.getAttribute("aria-expanded") === "true";
  if (!isOpen) return;
  navToggle.setAttribute("aria-expanded", "false");
  navToggle.setAttribute("aria-label", "Open menu");
  header.classList.remove("menu-open");
  mobileMenu.hidden = true;
  document.body.classList.remove("nav-open");
  if (returnFocus) navToggle.focus();
}

function openMenu() {
  if (!navToggle || !mobileMenu) return;
  header.classList.add("menu-open");
  mobileMenu.hidden = false;
  navToggle.setAttribute("aria-expanded", "true");
  navToggle.setAttribute("aria-label", "Close menu");
  document.body.classList.add("nav-open");
  const firstLink = $("a", mobileMenu);
  if (firstLink) firstLink.focus({ preventScroll: true });
}

function initHeader() {
  if (!navToggle || !mobileMenu) return;

  navToggle.addEventListener("click", () => {
    const isOpen = navToggle.getAttribute("aria-expanded") === "true";
    if (isOpen) closeMenu();
    else openMenu();
  });

  $$("a", mobileMenu).forEach((link) => link.addEventListener("click", () => closeMenu()));
  $$(".primary-nav a").forEach((link) => link.addEventListener("click", () => closeMenu()));

  document.addEventListener("keydown", (event) => {
    if (event.key === "Escape") closeMenu({ returnFocus: true });
  });

  window.addEventListener("resize", () => {
    if (window.innerWidth > 1020) closeMenu();
  });
}

let scrollTicking = false;

function updateScroll() {
  scrollTicking = false;
  const y = window.scrollY || window.pageYOffset;
  const vh = window.innerHeight;

  if (header) header.classList.toggle("is-scrolled", y > 24);

  const doc = document.documentElement;
  const max = doc.scrollHeight - vh;
  const pct = max > 0 ? Math.max(0, Math.min(1, y / max)) : 0;
  if (progressFill) progressFill.style.transform = `scaleX(${pct})`;

  let active = null;
  const marker = y + (header ? header.offsetHeight : 0) + 120;
  for (const item of navItems) {
    if (docTop(item.section) <= marker) active = item;
  }
  for (const item of navItems) {
    item.link.classList.toggle("is-active", item === active);
  }

  if (!reducedMotion) {
    const viewCenter = y + vh / 2;
    for (const el of parallaxItems) {
      const speed = parseFloat(el.dataset.parallax) || 0;
      const center = docTop(el) + el.offsetHeight / 2;
      const raw = (center - viewCenter) * speed * -1;
      const offset = Math.max(-150, Math.min(150, raw));
      el.style.setProperty("--py", `${offset.toFixed(2)}px`);
    }
  }
}

function onScroll() {
  if (scrollTicking) return;
  scrollTicking = true;
  requestAnimationFrame(updateScroll);
}

function initScrollEffects() {
  window.addEventListener("scroll", onScroll, { passive: true });
  window.addEventListener("resize", onScroll);
  window.addEventListener("load", onScroll);
  updateScroll();
}

/* ------------------------------------------------------------------ */
/*  3. Scroll reveals                                                  */
/* ------------------------------------------------------------------ */

function initReveals() {
  const items = $$(".line-reveal, [data-reveal]");
  if (!("IntersectionObserver" in window) || reducedMotion) {
    items.forEach((el) => el.classList.add("is-visible"));
    return;
  }

  const io = new IntersectionObserver(
    (entries) => {
      entries.forEach((entry) => {
        if (entry.isIntersecting) {
          entry.target.classList.add("is-visible");
          io.unobserve(entry.target);
        }
      });
    },
    { threshold: 0.12, rootMargin: "0px 0px -7% 0px" }
  );

  items.forEach((el) => io.observe(el));
  // Anything already on screen at load should show immediately.
  requestAnimationFrame(() => {
    items.forEach((el) => {
      const rect = el.getBoundingClientRect();
      if (rect.top < window.innerHeight * 0.92 && rect.bottom > 0) el.classList.add("is-visible");
    });
  });
}

/* ------------------------------------------------------------------ */
/*  4. Services tabs                                                   */
/* ------------------------------------------------------------------ */

const SERVICES = {
  repair: {
    image: "/img/service-repair.jpg",
    imageAlt: "A technician repairing an open laptop at a workbench",
    badge: "Same-day diagnosis",
    badgeIcon: "bolt",
    kicker: "For slow, stuck and silent machines",
    title: "Laptop or desktop acting up? We bring it back to life.",
    desc: "From cracked screens and dead batteries to slow startups and blue screens, we find the real fault and fix it properly. Bring it in or let us come to you.",
    items: [
      "Screen, keyboard, battery & hinge replacement",
      "SSD and RAM upgrades that make old machines feel new",
      "Virus removal, OS install & data backup",
      "Motherboard-level diagnosis & chip-level repair",
      "New business laptops, desktops & custom builds",
      "Setup, data transfer & safe disposal of old devices",
    ],
    meta: [
      ["bolt", "Same-day fix for most common faults"],
      ["shield", "Clear service warranty*"],
    ],
    cta: "Book a computer repair",
    prefill: "Laptop / desktop repair",
  },
  print: {
    image: "/img/service-print.jpg",
    imageAlt: "A technician opening the toner drawer of an office printer",
    badge: "On-site service",
    badgeIcon: "pin",
    kicker: "For printers that pick the worst moments",
    title: "Jammed, streaky, blank or offline? Consider it handled.",
    desc: "We service inkjet, laser, all-in-one, thermal and dot-matrix printers — mono and colour — for homes, shops and offices. If it prints, scans or copies, we can help.",
    items: [
      "Paper jams, roller & pick-up assembly repairs",
      "Printhead cleaning, fuser, drum & formatter fixes",
      "Wi-Fi, network & driver setup",
      "New printer supply, installation & demo",
      "Preventive maintenance & deep cleaning",
      "Toner and ink refills, original or compatible",
    ],
    meta: [
      ["pin", "On-site printer service available"],
      ["shield", "All major brands supported"],
    ],
    cta: "Book a printer service",
    prefill: "Printer repair",
  },
  parts: {
    image: "/img/service-parts.jpg",
    imageAlt: "RAM sticks, an SSD, a keyboard, cooling fans and a screwdriver on a workbench",
    badge: "Genuine + compatible",
    badgeIcon: "chip",
    kicker: "For upgrades, repairs and hard-to-find spares",
    title: "The right part. Fitted properly. Priced fairly.",
    desc: "We stock genuine and quality-compatible parts for laptops, desktops and printers — and fit them for you if you prefer. Send a model number or a photo and we take it from there.",
    items: [
      "RAM, SSDs, hard drives & cooling fans",
      "Screens, keyboards, batteries, hinges & chargers",
      "Motherboards, Wi-Fi cards & docking stations",
      "Drums, fusers, rollers, developers & maintenance kits",
      "Genuine and compatible options with clear pricing",
      "Bulk parts for offices, resellers & service partners",
    ],
    meta: [
      ["chip", "Genuine + quality-compatible options"],
      ["truck", "Bulk & B2B pricing available"],
    ],
    cta: "Ask for a part",
    prefill: "Buy a product or part",
  },
  business: {
    image: "/img/service-business.jpg",
    imageAlt: "A modern office with desktop computers, a laptop and a network router",
    badge: "Office-ready support",
    badgeIcon: "shield",
    kicker: "For teams that need tech to just work",
    title: "Your own IT desk — without hiring one.",
    desc: "We plan, supply, maintain and repair the tech your organisation runs on. One number to call, one team accountable, and a clear plan that fits the size of your team.",
    items: [
      "Annual Maintenance Contracts (AMC) & managed IT",
      "Preventive health checks & asset registers",
      "Office setup: PCs, printers, network & Wi-Fi",
      "Bulk laptops, cartridges & consumables",
      "Priority on-site support & remote help",
      "GST invoices, quarterly reviews & one point of contact",
    ],
    meta: [
      ["shield", "Plans for 5 to 500+ devices"],
      ["pin", "Offices, schools, clinics & shops"],
    ],
    cta: "Plan my office setup",
    prefill: "Business IT / AMC",
  },
};

function initServices() {
  const tabs = $$(".service-tab");
  const panel = $("#service-panel");
  const art = $("#service-art");
  const kicker = $("#service-kicker");
  const title = $("#service-title");
  const desc = $("#service-desc");
  const list = $("#service-list");
  const meta = $("#service-meta");
  const cta = $("#service-cta");

  if (!panel || !tabs.length) return;

  function setService(key) {
    const data = SERVICES[key];
    if (!data) return;

    tabs.forEach((tab) => {
      const selected = tab.dataset.service === key;
      tab.classList.toggle("is-active", selected);
      tab.setAttribute("aria-selected", String(selected));
      tab.tabIndex = selected ? 0 : -1;
    });

    panel.setAttribute("aria-labelledby", `tab-${key}`);
    kicker.textContent = data.kicker;
    title.textContent = data.title;
    desc.textContent = data.desc;
    list.innerHTML = data.items.map((item) => `<li>${icon("check")}<span>${item}</span></li>`).join("");
    meta.innerHTML = data.meta
      .map(([ic, text]) => `<span>${icon(ic)} ${text}</span>`)
      .join("");
    cta.innerHTML = `${data.cta} ${icon("arrow")}`;
    cta.dataset.prefill = data.prefill;
    art.innerHTML = data.image
      ? `<img class="service-panel__photo" src="${data.image}" alt="${data.imageAlt}" loading="lazy" decoding="async" /><span class="service-panel__badge">${icon(data.badgeIcon)} ${data.badge}</span>`
      : serviceArt[key] || "";

    panel.classList.remove("is-swapping");
    void panel.offsetWidth;
    panel.classList.add("is-swapping");
  }

  tabs.forEach((tab) => {
    tab.addEventListener("click", () => setService(tab.dataset.service));

    tab.addEventListener("keydown", (event) => {
      const keys = ["ArrowRight", "ArrowLeft", "ArrowDown", "ArrowUp", "Home", "End"];
      if (!keys.includes(event.key)) return;
      event.preventDefault();
      const current = tabs.indexOf(tab);
      let next = current;
      if (event.key === "ArrowRight" || event.key === "ArrowDown") next = (current + 1) % tabs.length;
      if (event.key === "ArrowLeft" || event.key === "ArrowUp") next = (current - 1 + tabs.length) % tabs.length;
      if (event.key === "Home") next = 0;
      if (event.key === "End") next = tabs.length - 1;
      tabs[next].focus();
      setService(tabs[next].dataset.service);
    });
  });

  // Footer service shortcuts select the right tab before scrolling.
  $$("[data-service-link]").forEach((link) => {
    link.addEventListener("click", () => setService(link.dataset.serviceLink));
  });

  // Paint the first tab through the same path so markup and state agree.
  setService("repair");

  // Links/buttons anywhere on the page can pre-select what the form is for.
  document.addEventListener("click", (event) => {
    const trigger = event.target.closest("[data-prefill]");
    if (!trigger) return;
    const select = $("#f-need");
    if (!select) return;
    const value = trigger.dataset.prefill;
    if ([...select.options].some((option) => option.value === value)) {
      select.value = value;
      select.dispatchEvent(new Event("change", { bubbles: true }));
      select.classList.remove("is-prefilled");
      void select.offsetWidth;
      select.classList.add("is-prefilled");
    }
  });
}

/* ------------------------------------------------------------------ */
/*  5. Refill scroll story                                             */
/* ------------------------------------------------------------------ */

const REFILL_SCENES = [
  { fill: 0.015, meter: 0, quote: "Empty? Not for long." },
  { fill: 0.64, meter: 64, quote: "Fresh toner, new seals, chip reset." },
  { fill: 1, meter: 100, quote: "Tested, packed and ready for work." },
];

function initRefills() {
  const story = $("#refill-story");
  const steps = $$(".refill-step", story || document);
  const visual = $("#refill-visual");
  const fillEl = $("#ink-fill");
  const topEl = $("#ink-top");
  const meterFill = $("#refill-meter-fill");
  const meterValue = $("#refill-meter-value");
  const quote = $("#refill-quote-text");
  const scene3dMount = $("#refill-3d");

  if (!story || !steps.length || !fillEl || !topEl) return;

  // Real 3D cartridge scene. If WebGL is unavailable, the SVG stays in place.
  let scene3d = null;
  if (scene3dMount) {
    try {
      scene3d = initRefillScene(scene3dMount, { reducedMotion });
    } catch {
      scene3d = null;
    }
    if (scene3d) visual?.classList.add("has-3d");
  }

  const TANK_BOTTOM = 302;
  const TANK_TOP = 174;
  const TANK_HEIGHT = TANK_BOTTOM - TANK_TOP;
  const state = { fill: 0, meter: 0 };
  let current = -1;
  let animId = 0;

  function paint(fill, meter) {
    const y = TANK_BOTTOM - TANK_HEIGHT * fill;
    fillEl.setAttribute("y", y.toFixed(2));
    fillEl.setAttribute("height", Math.max(0, TANK_BOTTOM - y).toFixed(2));
    topEl.setAttribute("transform", `translate(0 ${y.toFixed(2)})`);
    if (meterFill) meterFill.style.width = `${meter.toFixed(1)}%`;
    if (meterValue) meterValue.textContent = `${Math.round(meter)}%`;
    if (scene3d) scene3d.setFill(fill);
  }

  function animateTo(targetFill, targetMeter) {
    cancelAnimationFrame(animId);
    if (reducedMotion) {
      state.fill = targetFill;
      state.meter = targetMeter;
      paint(state.fill, state.meter);
      return;
    }
    const fromFill = state.fill;
    const fromMeter = state.meter;
    const start = performance.now();
    const duration = 780;

    function frame(now) {
      const p = Math.min(1, (now - start) / duration);
      const ease = 1 - Math.pow(1 - p, 3);
      state.fill = fromFill + (targetFill - fromFill) * ease;
      state.meter = fromMeter + (targetMeter - fromMeter) * ease;
      paint(state.fill, state.meter);
      if (p < 1) animId = requestAnimationFrame(frame);
    }
    animId = requestAnimationFrame(frame);
  }

  function setScene(index, force = false) {
    const i = Math.max(0, Math.min(steps.length - 1, index));
    if (!force && i === current) return;
    current = i;
    steps.forEach((step, n) => step.classList.toggle("is-active", n === i));
    visual.dataset.step = String(i);
    const scene = REFILL_SCENES[i];
    if (quote) quote.textContent = scene.quote;
    animateTo(scene.fill, scene.meter);
  }

  setScene(0, true);

  // The scene changes where a scene's copy sits on screen. On stacked layouts
  // the sticky visual covers the top of the viewport, so the line moves down.
  const activeLine = () => (window.innerWidth <= 900 ? 0.66 : 0.5);

  if ("IntersectionObserver" in window) {
    const pct = activeLine() * 100;
    const io = new IntersectionObserver(
      (entries) => {
        entries.forEach((entry) => {
          if (entry.isIntersecting) setScene(Number(entry.target.dataset.step));
        });
      },
      { rootMargin: `-${Math.round(pct - 8)}% 0px -${Math.round(100 - pct - 8)}% 0px`, threshold: 0 }
    );
    steps.forEach((step) => io.observe(step));
  }

  // Clicking a scene should also bring it to life (handy on short screens).
  steps.forEach((step) => {
    step.addEventListener("click", () => setScene(Number(step.dataset.step)));
  });

  // Scroll fallback: if observers are throttled (hidden tab), position still wins.
  let syncId = 0;
  function syncFromScroll() {
    syncId = 0;
    const band = window.innerHeight * activeLine();
    for (let n = 0; n < steps.length; n++) {
      const rect = steps[n].getBoundingClientRect();
      if (rect.top <= band && rect.bottom > band) {
        setScene(n);
        break;
      }
    }
  }
  function requestSync() {
    if (!syncId) syncId = requestAnimationFrame(syncFromScroll);
  }
  window.addEventListener("scroll", requestSync, { passive: true });
  window.addEventListener("resize", requestSync);
}

/* ------------------------------------------------------------------ */
/*  6. Shop filters                                                    */
/* ------------------------------------------------------------------ */

const FILTER_LABELS = {
  laptops: "in Laptops & desktops",
  printers: "in Printers",
  cartridges: "in Cartridges & refills",
  parts: "in Parts & accessories",
};

function initShop() {
  const buttons = $$(".filter");
  const products = $$("#shop-grid .product");
  const count = $("#shop-count");
  if (!buttons.length || !products.length) return;

  function applyFilter(filter) {
    buttons.forEach((btn) => {
      const active = btn.dataset.filter === filter;
      btn.classList.toggle("is-active", active);
      btn.setAttribute("aria-pressed", String(active));
    });

    let shown = 0;
    products.forEach((product) => {
      const show = filter === "all" || product.dataset.category === filter;
      product.classList.toggle("is-hidden", !show);
      product.classList.remove("is-appearing");
      if (show) {
        shown += 1;
        void product.offsetWidth;
        product.classList.add("is-appearing");
      }
    });

    if (count) {
      count.textContent =
        filter === "all"
          ? `Showing all ${shown} products`
          : `Showing ${shown} ${FILTER_LABELS[filter] || "products"}`;
    }
  }

  buttons.forEach((btn) => btn.addEventListener("click", () => applyFilter(btn.dataset.filter)));
  applyFilter("all");
}

/* ------------------------------------------------------------------ */
/*  7. Crew characters                                                 */
/* ------------------------------------------------------------------ */

function initCrew() {
  $$(".crew-card__stage").forEach((btn) => {
    let timer = 0;
    btn.addEventListener("click", () => {
      const card = btn.closest(".crew-card");
      card.classList.remove("is-awake");
      void card.offsetWidth;
      card.classList.add("is-awake");
      btn.setAttribute("aria-pressed", "true");
      clearTimeout(timer);
      timer = window.setTimeout(() => {
        card.classList.remove("is-awake");
        btn.setAttribute("aria-pressed", "false");
      }, 1500);
    });
  });
}

/* ------------------------------------------------------------------ */
/*  8. Contact form (builds an email draft, no backend needed)         */
/* ------------------------------------------------------------------ */

function initContactForm() {
  const form = $("#contact-form");
  const success = $("#form-success");
  const successLink = $("#form-success-link");
  const resetBtn = $("#form-reset");
  if (!form || !success) return;

  const fields = {
    name: $("#f-name"),
    phone: $("#f-phone"),
    email: $("#f-email"),
    company: $("#f-company"),
    need: $("#f-need"),
    message: $("#f-message"),
  };

  const rules = {
    name: (value) => {
      if (value.trim().length < 2) return "Please tell us your name.";
      return "";
    },
    phone: (value) => {
      const digits = value.replace(/\D/g, "");
      if (!digits) return "Please add a phone number so we can reach you.";
      if (digits.length < 10 || digits.length > 13) return "Enter a valid phone number with area or country code.";
      return "";
    },
    email: (value) => {
      const v = value.trim();
      if (!v) return "";
      if (!/^[^\s@]+@[^\s@]+\.[^\s@]{2,}$/.test(v)) return "That email does not look right. Please check it.";
      return "";
    },
    need: (value) => {
      if (!value) return "Please choose what you need help with.";
      return "";
    },
    message: (value) => {
      if (value.trim().length < 5) return "Please add a few details so we can help faster.";
      return "";
    },
  };

  function showError(key, message) {
    const input = fields[key];
    if (!input) return;
    const errorEl = $(`#err-${key}`);
    const wrapper = input.closest(".field");
    if (errorEl) {
      errorEl.textContent = message;
      errorEl.hidden = !message;
    }
    if (wrapper) wrapper.classList.toggle("has-error", Boolean(message));
    input.setAttribute("aria-invalid", message ? "true" : "false");
  }

  function validateField(key) {
    const input = fields[key];
    if (!input || !rules[key]) return "";
    const message = rules[key](input.value);
    showError(key, message);
    return message;
  }

  function validateAll() {
    let firstBad = null;
    Object.keys(rules).forEach((key) => {
      const message = validateField(key);
      if (message && !firstBad) firstBad = fields[key];
    });
    if (firstBad) {
      firstBad.focus({ preventScroll: false });
      firstBad.scrollIntoView({ behavior: reducedMotion ? "auto" : "smooth", block: "center" });
      return false;
    }
    return true;
  }

  Object.keys(rules).forEach((key) => {
    const input = fields[key];
    if (!input) return;
    const eventName = input.tagName === "SELECT" ? "change" : "input";
    input.addEventListener(eventName, () => {
      if (input.getAttribute("aria-invalid") === "true") validateField(key);
    });
    input.addEventListener("blur", () => {
      if (input.value.trim() !== "") validateField(key);
    });
  });

  form.addEventListener("submit", (event) => {
    event.preventDefault();
    if (!validateAll()) return;

    const name = fields.name.value.trim();
    const phone = fields.phone.value.trim();
    const email = fields.email.value.trim();
    const company = fields.company.value.trim();
    const need = fields.need.value;
    const message = fields.message.value.trim();

    const subject = `Service request: ${need} — ${name}`;
    const bodyLines = [
      "Hi R.N Technologies & Services team,",
      "",
      message,
      "",
      "— — —",
      `Name: ${name}`,
      `Phone: ${phone}`,
      `Email: ${email || "Not shared"}`,
      `Company: ${company || "Not shared"}`,
      `Need help with: ${need}`,
    ];

    const mailto = `mailto:rntservicesmlr@gmail.com?subject=${encodeURIComponent(subject)}&body=${encodeURIComponent(bodyLines.join("\n"))}`;
    if (successLink) successLink.href = mailto;

    form.hidden = true;
    success.hidden = false;
    success.scrollIntoView({ behavior: reducedMotion ? "auto" : "smooth", block: "nearest" });

    // Hand the finished message to the visitor's email app.
    window.location.href = mailto;
  });

  if (resetBtn) {
    resetBtn.addEventListener("click", () => {
      form.reset();
      Object.keys(rules).forEach((key) => showError(key, ""));
      success.hidden = true;
      form.hidden = false;
      fields.name.focus({ preventScroll: true });
    });
  }
}

/* ------------------------------------------------------------------ */
/*  9. Loading screen                                                  */
/* ------------------------------------------------------------------ */

function initPreloader() {
  const minDisplay = reducedMotion ? 450 : 1500;
  const started = performance.now();
  let triggered = false;

  const finish = () => {
    if (triggered) return;
    triggered = true;
    const preloader = $("#preloader");
    if (preloader) preloader.classList.add("is-done");
    document.documentElement.classList.remove("preload-lock");
    if (preloader) setTimeout(() => preloader.remove(), 800);
  };

  const trigger = () => {
    const wait = Math.max(0, minDisplay - (performance.now() - started));
    setTimeout(finish, wait);
  };

  if (document.readyState === "complete") trigger();
  else window.addEventListener("load", trigger, { once: true });

  // Fallback: start the exit even if the load event is delayed.
  setTimeout(trigger, 5000);
}

/* ------------------------------------------------------------------ */
/*  10. Boot                                                           */
/* ------------------------------------------------------------------ */

function boot() {
  initPreloader();
  injectArt();
  initHeader();
  initScrollEffects();
  initReveals();
  initServices();
  initRefills();
  initShop();
  initCrew();
  initContactForm();

  const year = $("#year");
  if (year) year.textContent = String(new Date().getFullYear());

  const stage = $("#hero-stage");
  if (stage) {
    try {
      initHeroScene(stage);
    } catch (error) {
      stage.classList.add("no-webgl");
      console.warn("3D hero could not start; showing the illustrated fallback.", error);
    }
  }
}

if (document.readyState === "loading") {
  document.addEventListener("DOMContentLoaded", boot, { once: true });
} else {
  boot();
}
