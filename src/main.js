import "@fontsource-variable/bricolage-grotesque";
import "@fontsource-variable/manrope";

import { characterArt, productArt } from "./art.js";

const $ = (selector, scope = document) => scope.querySelector(selector);
const $$ = (selector, scope = document) => Array.from(scope.querySelectorAll(selector));
const reducedMotion = window.matchMedia("(prefers-reduced-motion: reduce)").matches;

function afterPreloader(callback) {
  const schedule = () => {
    if ("requestIdleCallback" in window) window.requestIdleCallback(callback, { timeout: 1500 });
    else window.setTimeout(callback, 0);
  };
  if (document.documentElement.classList.contains("preload-lock")) {
    window.addEventListener("site-ready", schedule, { once: true });
  } else schedule();
}

// Static hosts may serve a directory index with a trailing slash.
const cleanPath = window.location.pathname.match(/^\/(sales|laptops|printers|parts|services|refills)(?:\/index\.html|\/)$/);
if (cleanPath || window.location.pathname === "/index.html") {
  const path = cleanPath ? "/" + cleanPath[1] : "/";
  window.history.replaceState(window.history.state, "", path + window.location.search + window.location.hash);
}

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
  "latitude-5450": { src: "/img/product-latitude-5450.jpg", alt: "Dell Latitude 5450 business laptop, open" },
  "elitebook-840": { src: "/img/product-elitebook-840-g10.jpg", alt: "HP EliteBook 840 G10 business laptop, open" },
  "thinkpad-t14": { src: "/img/product-thinkpad-t14.jpg", alt: "Lenovo ThinkPad T14 Gen 4 laptop seen from the back" },
  "vivobook-15": { src: "/img/product-vivobook-15.jpg", alt: "ASUS Vivobook 15 laptop, open" },
  "optiplex-7010": { src: "/img/product-optiplex-7010.jpg", alt: "Dell OptiPlex 7010 small form factor desktop" },
  "pro-sff-400": { src: "/img/product-pro-sff-400-g9.jpg", alt: "HP Pro SFF 400 G9 small form factor desktop" },
  "laserjet-m404": { src: "/img/product-laserjet-m404dn.jpg", alt: "HP LaserJet Pro M404dn mono laser printer" },
  "brother-dcp": { src: "/img/product-brother-dcp-l2540dw.jpg", alt: "Brother DCP-L2540DW mono laser all-in-one printer" },
  "canon-g3010": { src: "/img/product-canon-g3010.jpg", alt: "Canon PIXMA G3010 ink tank all-in-one printer" },
  "epson-l3250": { src: "/img/product-epson-l3250.jpg", alt: "Epson EcoTank L3250 ink tank all-in-one printer" },
  "tvs-msp250": { src: "/img/product-tvs-msp-250.jpg", alt: "TVS MSP 250 Star dot matrix printer" },
  "tvs-rp3200": { src: "/img/product-tvs-rp-3200.jpg", alt: "TVS RP 3200 Plus thermal receipt printer" },
  "hp250-g9": { src: "/img/product-hp250-g9.jpg", alt: "HP 250 G9 laptop, open" },
  "probook-450": { src: "/img/product-probook-450.jpg", alt: "HP ProBook 450 G10 business laptop, open" },
  "dell-15": { src: "/img/product-dell-15.jpg", alt: "Dell 15 laptop, open" },
  "optiplex-7020": { src: "/img/product-optiplex-7020.jpg", alt: "Dell OptiPlex 7020 small form factor desktop" },
  "pro-tower-400": { src: "/img/product-pro-tower-400.jpg", alt: "HP Pro Tower 400 G9 desktop" },
  "smarttank-580": { src: "/img/product-smarttank-580.jpg", alt: "HP Smart Tank 580 ink tank all-in-one printer" },
  "ssd-980": { src: "/img/product-ssd-980.jpg", alt: "Samsung 980 NVMe M.2 SSD" },
  "router-c6": { src: "/img/product-router-c6.jpg", alt: "TP-Link Archer C6 dual-band Wi-Fi router" },
  "keyboard-mk270": { src: "/img/product-keyboard-mk270.jpg", alt: "Logitech MK270r wireless keyboard and mouse" },
  "hp245-g10": { src: "/img/product-hp245-g10.jpg", alt: "HP 245 G10 laptop, open" },
  "hp255-g10": { src: "/img/product-hp255-g10.jpg", alt: "HP 255 G10 laptop, open" },
  "hp15s": { src: "/img/product-hp15s.jpg", alt: "HP 15s laptop, open" },
  "elitebook-640-g10": { src: "/img/product-elitebook-640-g10.jpg", alt: "HP EliteBook 640 G10 business laptop, open" },
  "elitebook-660-g11": { src: "/img/product-elitebook-660-g11.jpg", alt: "HP EliteBook 660 G11 business laptop, open" },
  "probook-460-g11": { src: "/img/product-probook-460-g11.jpg", alt: "HP ProBook 460 G11 business laptop, open" },
  "latitude-3450": { src: "/img/product-latitude-3450.jpg", alt: "Dell Latitude 3450 laptop, open" },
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
const subnavLinks = $$(".subnav a[href^='#']");
const subnavItems = subnavLinks
  .map((link) => ({
    link,
    section: document.getElementById(link.getAttribute("href").slice(1)),
  }))
  .filter((item) => item.section);
let subnavActiveLink = null;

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
let measurePending = false;
let scrollLayout = { max: 0, height: 0, header: 0, parallax: [] };
let activeNav = null;
const coarsePointer = window.matchMedia("(pointer: coarse)").matches;

function measureScrollLayout() {
  measurePending = false;
  scrollLayout = {
    max: Math.max(0, document.documentElement.scrollHeight - window.innerHeight),
    height: window.innerHeight,
    header: header?.offsetHeight || 0,
    parallax: reducedMotion || coarsePointer ? [] : parallaxItems.map(el => ({
      el,
      speed: parseFloat(el.dataset.parallax) || 0,
      center: docTop(el) + el.offsetHeight / 2,
    })),
  };
  for (const item of [...navItems, ...subnavItems]) item.top = docTop(item.section);
  onScroll();
}

function scheduleScrollMeasure() {
  if (measurePending) return;
  measurePending = true;
  requestAnimationFrame(measureScrollLayout);
}

function updateScroll() {
  scrollTicking = false;
  const y = window.scrollY || window.pageYOffset;
  const vh = scrollLayout.height;

  if (header) header.classList.toggle("is-scrolled", y > 24);

  const max = scrollLayout.max;
  const pct = max > 0 ? Math.max(0, Math.min(1, y / max)) : 0;
  if (progressFill) progressFill.style.transform = `scaleX(${pct})`;

  let active = null;
  const marker = y + scrollLayout.header + 120;
  for (const item of navItems) {
    if (item.top <= marker) active = item;
  }
  if (active !== activeNav) {
    activeNav = active;
    for (const item of navItems) item.link.classList.toggle("is-active", item === active);
  }

  let subActive = null;
  for (const item of subnavItems) {
    if (item.top <= marker) subActive = item;
  }
  const subActiveLink = subActive ? subActive.link : null;
  if (subActiveLink !== subnavActiveLink) {
    subnavActiveLink = subActiveLink;
    for (const item of subnavItems) {
      const on = item === subActive;
      item.link.classList.toggle("is-active", on);
      if (on) item.link.setAttribute("aria-current", "true");
      else item.link.removeAttribute("aria-current");
    }
    const row = subActiveLink ? subActiveLink.closest(".subnav__links") : null;
    if (row && row.scrollWidth > row.clientWidth + 4) {
      const rowRect = row.getBoundingClientRect();
      const linkRect = subActiveLink.getBoundingClientRect();
      row.scrollTo({
        left: row.scrollLeft + (linkRect.left - rowRect.left) - (row.clientWidth - linkRect.width) / 2,
        behavior: reducedMotion ? "auto" : "smooth",
      });
    }
  }

  if (!reducedMotion && !coarsePointer) {
    const viewCenter = y + vh / 2;
    for (const { el, speed, center } of scrollLayout.parallax) {
      if (Math.abs(center - viewCenter) > vh * 1.5) continue;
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
  window.addEventListener("resize", scheduleScrollMeasure);
  window.addEventListener("load", scheduleScrollMeasure);
  document.fonts?.ready.then(scheduleScrollMeasure);
  if ("ResizeObserver" in window) new ResizeObserver(scheduleScrollMeasure).observe(document.body);
  measureScrollLayout();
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
/*  4. Services rescue deck                                            */
/* ------------------------------------------------------------------ */

const SERVICES = {
  repair: {
    num: "01",
    icon: "laptop",
    label: "Computers & laptops",
    small: "Repair, setup & upgrades",
    accent: "#C63D28",
    on: "#FBF6EC",
    image: "/img/service-repair.jpg",
    imageAlt: "A technician repairing an open laptop at a workbench",
    badge: "On-site or in-store",
    badgeIcon: "pin",
    kicker: "For slow, stuck and silent machines",
    title: "Laptop or desktop acting up? We bring it back to life.",
    desc: "From cracked screens and dead batteries to slow startups and blue screens, we find the real fault and fix it properly — at your home, shop or office, or at our workshop.",
    items: [
      "Screen, keyboard, battery & hinge replacement",
      "SSD and RAM upgrades that make old machines feel new",
      "Virus removal, OS install & data backup",
      "Motherboard-level diagnosis & chip-level repair",
      "On-site visits for homes, shops & offices",
      "Setup, data transfer & safe disposal of old devices",
    ],
    meta: [
      ["pin", "We come to your home or office"],
      ["bolt", "Visit timing confirmed when you book"],
    ],
    cta: "Book a computer service",
    prefill: "Laptop / desktop repair",
    more: "/services#laptops",
  },
  print: {
    num: "02",
    icon: "printer",
    label: "Printers",
    small: "Repair, service & setup",
    accent: "#F0941F",
    on: "#1A1A1E",
    image: "/img/service-print.jpg",
    imageAlt: "A technician opening the toner drawer of an office printer",
    badge: "On-site service",
    badgeIcon: "pin",
    kicker: "For printers that pick the worst moments",
    title: "Jammed, streaky, blank or offline? Consider it handled.",
    desc: "We service inkjet, laser, all-in-one, thermal and dot-matrix printers — mono and colour — for homes, shops and offices. If it prints, scans or copies, we can help — on site or at our workshop.",
    items: [
      "Paper jams, roller & pick-up assembly repairs",
      "Printhead cleaning, fuser, drum & formatter fixes",
      "Wi-Fi, network & driver setup",
      "Cartridge refill, chip reset & print testing",
      "On-site service & preventive maintenance",
    ],
    meta: [
      ["pin", "On-site printer service available"],
      ["shield", "All major brands supported"],
    ],
    cta: "Book a printer service",
    prefill: "Printer repair",
    more: "/services#printers",
  },
  refills: {
    num: "03",
    icon: "drop",
    label: "Refills & cartridges",
    small: "Toner & ink refill",
    accent: "#3D7EBF",
    on: "#FBF6EC",
    image: "/img/refill-lab.jpg",
    imageAlt: "Toner cartridges, a funnel and a toner bottle on a refill workshop bench",
    badge: "In our lab or picked up",
    badgeIcon: "drop",
    kicker: "For cartridges that still have a life left",
    title: "Toner low? Give it a second life.",
    desc: "We clean the cartridge, renew the worn parts, refill it with quality toner or ink and test-print it before it comes home. Original and compatible cartridges are on the shelf too.",
    items: [
      "Toner, inkjet, drum, ribbon & bulk ink refills",
      "Old toner cleared, worn parts renewed, chip reset",
      "Print-tested before it comes back to you",
      "Free pickup & drop for offices",
      "Original & compatible cartridges also in stock",
    ],
    meta: [
      ["drop", "Refilled in our lab at Embassy Plaza"],
      ["shield", "Cheaper than a new cartridge"],
    ],
    cta: "Book a toner refill",
    prefill: "Toner / ink refill",
    more: "/refills",
  },
  parts: {
    num: "04",
    icon: "chip",
    label: "Parts & upgrades",
    small: "RAM, storage & fitting",
    accent: "#3D7EBF",
    on: "#FBF6EC",
    image: "/img/service-parts.jpg",
    imageAlt: "RAM sticks, an SSD, a keyboard, cooling fans and a screwdriver on a workbench",
    badge: "On-site or in-store",
    badgeIcon: "pin",
    kicker: "For upgrades, repairs and hard-to-find spares",
    title: "The right part. Fitted properly. Backed by us.",
    desc: "Tell us the model and the fault. We find the right genuine or quality-compatible part and fit it at our workshop or at your place. Want to buy the part only? That is on the Sales page.",
    items: [
      "Laptop & PC RAM, SSD and hard drive upgrades",
      "Screens, keyboards, batteries, hinges & chargers",
      "Motherboards, Wi-Fi cards & docking stations",
      "Drums, fusers, rollers, developers & maintenance kits",
      "Compatibility checks, fitting, data migration & testing",
    ],
    meta: [
      ["pin", "Fitted at our workshop or your place"],
      ["shield", "Genuine parts, tested by our team"],
    ],
    cta: "Book an upgrade",
    prefill: "Upgrade / part fitting",
    more: "/services#parts",
  },
};

const SERVICE_ORDER = ["repair", "print", "refills", "parts"];

function initServices() {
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

  const desk = $("#svc-desk");
  if (!desk) return;
  const tabsWrap = $(".svc-tabs", desk);
  const panel = $(".svc-panel", desk);
  if (!tabsWrap || !panel) return;

  tabsWrap.innerHTML = SERVICE_ORDER.map((key) => {
    const data = SERVICES[key];
    if (!data) return "";
    return `
      <button class="svc-tab" type="button" role="tab" id="svc-tab-${key}" aria-controls="svc-panel" aria-selected="false" tabindex="-1" data-service="${key}">
        <span class="svc-tab__icon">${icon(data.icon)}</span>
        <span class="svc-tab__text">
          <strong>${data.label}</strong>
          <small>${data.small}</small>
        </span>
        <span class="svc-tab__num" aria-hidden="true">${data.num}</span>
      </button>`;
  }).join("");

  const tabs = $$(".svc-tab", tabsWrap);
  if (!tabs.length) return;

  const panelMarkup = (data) => `
    <figure class="svc-panel__media">
      <img src="${data.image}" alt="${data.imageAlt}" width="1000" height="743" loading="lazy" decoding="async" />
      <span class="svc-panel__badge">${icon(data.badgeIcon)} ${data.badge}</span>
      <span class="svc-panel__num" aria-hidden="true">${data.num}</span>
    </figure>
    <div class="svc-panel__body">
      <p class="svc-panel__kicker">${data.kicker}</p>
      <h3>${data.title}</h3>
      <p class="svc-panel__desc">${data.desc}</p>
      <ul class="check-list svc-panel__list">
        ${data.items.map((item) => `<li>${icon("check")}<span>${item}</span></li>`).join("")}
      </ul>
      <div class="svc-panel__meta">
        ${data.meta.map(([ic, text]) => `<span>${icon(ic)} ${text}</span>`).join("")}
      </div>
      <div class="svc-panel__foot">
        <a class="btn btn--yellow" href="#contact" data-prefill="${data.prefill}">${data.cta} ${icon("arrow")}</a>
        <a class="text-link" href="${data.more}">Full details ${icon("arrow")}</a>
      </div>
    </div>`;

  let current = null;
  let swapTimer = 0;

  function select(key, { animate = true } = {}) {
    const data = SERVICES[key];
    if (!data || key === current) return;
    current = key;
    tabs.forEach((tab) => {
      const active = tab.dataset.service === key;
      tab.classList.toggle("is-active", active);
      tab.setAttribute("aria-selected", String(active));
      tab.tabIndex = active ? 0 : -1;
    });
    panel.innerHTML = panelMarkup(data);
    panel.setAttribute("aria-labelledby", `svc-tab-${key}`);
    if (animate && !reducedMotion) {
      panel.classList.remove("is-swapping");
      void panel.offsetWidth;
      panel.classList.add("is-swapping");
      window.clearTimeout(swapTimer);
      swapTimer = window.setTimeout(() => panel.classList.remove("is-swapping"), 600);
    }
  }

  tabsWrap.addEventListener("click", (event) => {
    const tab = event.target.closest(".svc-tab");
    if (tab) select(tab.dataset.service);
  });

  tabsWrap.addEventListener("keydown", (event) => {
    const step = { ArrowDown: 1, ArrowRight: 1, ArrowUp: -1, ArrowLeft: -1 }[event.key];
    if (!step) return;
    event.preventDefault();
    const activeEl = document.activeElement.closest(".svc-tab");
    const index = tabs.indexOf(activeEl);
    if (index < 0) return;
    const next = tabs[(index + step + tabs.length) % tabs.length];
    next.focus();
    select(next.dataset.service);
  });

  select(SERVICE_ORDER[0], { animate: false });
}

/* ------------------------------------------------------------------ */
/*  5. Refill lab                                                      */
/* ------------------------------------------------------------------ */

const REFILL_SCENES = [
  { fill: 0.015, meter: 0, quote: "We check the cartridge first." },
  { fill: 0.64, meter: 64, quote: "Cleaned, refilled and checked." },
  { fill: 1, meter: 100, quote: "Test-printed and ready to return." },
];

function initRefills() {
  const track = $("#refill-story");
  const stage = $("#refill-stage");
  if (!track || !stage) return;
  const steps = $$(".refill-step", track || document);
  const indexBtns = $$(".refill-stage__index button", track || document);
  const visual = $("#refill-visual");
  const fillEl = $("#ink-fill");
  const topEl = $("#ink-top");
  const meterFill = $("#refill-meter-fill");
  const meterValue = $("#refill-meter-value");
  const meterEl = $(".refill-meter", stage);
  const quote = $("#refill-quote-text");
  const scene3dMount = $("#refill-3d");

  if (!track || !stage || !steps.length || !fillEl || !topEl) return;

  // Real 3D cartridge scene. If WebGL is unavailable, the SVG stays in place.
  let scene3d = null;
  if (scene3dMount) {
    afterPreloader(() => import("./refillScene.js").then(({ initRefillScene }) => {
      scene3d = initRefillScene(scene3dMount, { reducedMotion });
      if (scene3d) {
        scene3d.setFill(state.fill);
        visual?.classList.add("has-3d");
      }
    }).catch(() => {
      // Keep the illustrated refill scene when WebGL or the module is unavailable.
    }));
  }

  const TANK_BOTTOM = 302;
  const TANK_TOP = 174;
  const TANK_HEIGHT = TANK_BOTTOM - TANK_TOP;
  const state = { fill: 0, meter: 0 };
  const SCENE_COUNT = REFILL_SCENES.length;
  let current = -1;
  let scrollFrame = 0;
  let trackTop = 0;
  let trackDistance = 1;
  let lastProgress = -1;

  const clamp01 = (value) => Math.max(0, Math.min(1, value));

  function paint(fill, meter) {
    const y = TANK_BOTTOM - TANK_HEIGHT * fill;
    fillEl.setAttribute("y", y.toFixed(2));
    fillEl.setAttribute("height", Math.max(0, TANK_BOTTOM - y).toFixed(2));
    topEl.setAttribute("transform", `translate(0 ${y.toFixed(2)})`);
    if (meterFill) meterFill.style.width = `${meter.toFixed(1)}%`;
    if (meterValue) meterValue.textContent = `${Math.round(meter)}%`;
    if (meterEl) meterEl.setAttribute("aria-valuenow", String(Math.round(meter)));
    if (scene3d) scene3d.setFill(fill);
  }

  function setScene(index) {
    const i = Math.max(0, Math.min(SCENE_COUNT - 1, index));
    if (i === current) return;
    current = i;
    steps.forEach((step, n) => step.classList.toggle("is-active", n === i));
    indexBtns.forEach((btn, n) => {
      btn.classList.toggle("is-active", n === i);
      if (n === i) btn.setAttribute("aria-current", "step");
      else btn.removeAttribute("aria-current");
    });
    if (visual) visual.dataset.step = String(i);
    if (quote) quote.textContent = REFILL_SCENES[i].quote;
  }

  // Scroll drives the whole story: step copy, toner pour and meter follow
  // how far the page has moved through the pinned track.
  function update() {
    const progress = clamp01((window.scrollY - trackTop) / trackDistance);
    if (progress === lastProgress) return;
    lastProgress = progress;
    const scaled = progress * (SCENE_COUNT - 1);
    const index = Math.min(SCENE_COUNT - 1, Math.round(scaled));
    const fromIndex = Math.floor(scaled);
    const toIndex = Math.min(SCENE_COUNT - 1, fromIndex + 1);
    const local = clamp01(scaled - fromIndex);

    setScene(index);

    const from = REFILL_SCENES[fromIndex];
    const to = REFILL_SCENES[toIndex];
    const fromFill = from.fill;
    const fromMeter = from.meter;
    state.fill = fromFill + (to.fill - fromFill) * local;
    state.meter = fromMeter + (to.meter - fromMeter) * local;
    paint(state.fill, state.meter);

    stage.style.setProperty("--p", progress.toFixed(4));
  }

  function measureTrack() {
    trackTop = track.getBoundingClientRect().top + window.scrollY;
    trackDistance = Math.max(1, track.offsetHeight - stage.offsetHeight);
    lastProgress = -1;
    update();
  }

  // The stage buttons under the card jump the page to that part of the story.
  indexBtns.forEach((btn) => {
    btn.addEventListener("click", () => {
      const idx = Math.max(0, Math.min(SCENE_COUNT - 1, Number(btn.dataset.step) || 0));
      const target = trackTop + Math.max(0, trackDistance * (idx / (SCENE_COUNT - 1)) - 1);
      window.scrollTo({ top: target, behavior: reducedMotion ? "auto" : "smooth" });
    });
  });

  setScene(0);
  state.fill = REFILL_SCENES[0].fill;
  state.meter = 0;
  paint(state.fill, state.meter);
  measureTrack();
  window.addEventListener("scroll", () => {
    if (scrollFrame) return;
    scrollFrame = requestAnimationFrame(() => {
      scrollFrame = 0;
      update();
    });
  }, { passive: true });
  window.addEventListener("resize", measureTrack);
  window.addEventListener("load", measureTrack);
  document.fonts?.ready.then(measureTrack);
  if ("ResizeObserver" in window) {
    const observer = new ResizeObserver(measureTrack);
    observer.observe(track);
    observer.observe(document.body);
  }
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

function initProductCatalog({ prefix, category, hashes }) {
  const grid = $("#" + prefix + "-grid");
  const brandSelect = $("#" + prefix + "-brand");
  if (!grid || !brandSelect) return;

  const cards = $$(".product", grid);
  const filterAttribute = "data-" + prefix + "-filter";
  const buttons = $$("[" + filterAttribute + "]");
  const count = $("#" + prefix + "-count");
  const empty = $("#" + prefix + "-empty");
  const cardType = card => card.getAttribute("data-" + category);
  const brands = new Map();
  cards.forEach((card) => {
    const name = $(".product__cat", card)?.textContent.split("·")[0].trim();
    if (name) brands.set(card.dataset.brand, name);
  });

  function render(type, brand, animate = false) {
    const available = new Set(cards
      .filter((card) => type === "all" || cardType(card) === type)
      .map((card) => card.dataset.brand));
    if (!available.has(brand)) brand = "all";
    brandSelect.replaceChildren(new Option("All brands", "all"));
    [...available].sort((a, b) => (brands.get(a) || a).localeCompare(brands.get(b) || b))
      .forEach((key) => brandSelect.add(new Option(brands.get(key) || key, key)));
    brandSelect.value = brand;

    buttons.forEach((button) => {
      const active = button.getAttribute(filterAttribute) === type;
      button.classList.toggle("is-active", active);
      button.setAttribute("aria-pressed", String(active));
    });
    let shown = 0;
    cards.forEach((card) => {
      const show = (type === "all" || cardType(card) === type)
        && (brand === "all" || card.dataset.brand === brand);
      card.hidden = !show;
      if (show) {
        shown++;
        if (animate) card.classList.add("is-visible");
      }
    });
    if (count) count.textContent = `Showing ${shown} ${shown === 1 ? "model" : "models"}`;
    if (empty) empty.hidden = shown > 0;
  }

  function readLocation() {
    const type = Object.keys(hashes).find(key => "#" + hashes[key] === location.hash) || "all";
    render(type, new URLSearchParams(location.search).get("brand") || "all");
  }

  function change(type, brand) {
    render(type, brand, true);
    const url = new URL(location.href);
    url.hash = hashes[type];
    if (brandSelect.value === "all") url.searchParams.delete("brand");
    else url.searchParams.set("brand", brandSelect.value);
    history.replaceState(null, "", url);
  }

  buttons.forEach((button) => button.addEventListener("click", () => {
    change(button.getAttribute(filterAttribute), brandSelect.value);
  }));
  brandSelect.addEventListener("change", () => {
    const type = buttons.find((button) => button.getAttribute("aria-pressed") === "true")?.getAttribute(filterAttribute) || "all";
    change(type, brandSelect.value);
  });
  window.addEventListener("hashchange", readLocation);
  window.addEventListener("popstate", readLocation);
  readLocation();
}

function initPartsCatalog() {
  const grid = $("#parts-grid");
  if (!grid) return;
  const cards = $$(".part-card", grid);
  const buttons = $$("[data-part-filter]");
  const search = $("#parts-search");
  const type = $("#parts-type");
  const brand = $("#parts-brand");
  const reset = $("#parts-reset");
  const more = $("#parts-more");
  const count = $("#parts-count");
  const empty = $("#parts-empty");
  const hashes = { all: "more", laptop: "laptop-parts", pc: "pc-parts", printer: "printer-parts" };
  const brands = ["Kingston", "WD", "Dell", "Intel", "AMD", "NVIDIA", "Samsung", "ASUS", "Noctua", "Seagate", "Fractal Design", "HP", "Epson", "Brother", "Canon"];
  const metadata = new Map(cards.map(card => {
    const title = $("h3", card)?.textContent.trim() || "";
    const component = $(".product__cat", card)?.textContent.split("·")[1]?.trim() || "Other";
    const maker = brands.find(name => title.toLowerCase().startsWith(name.toLowerCase() + " ")) || "Model-specific / other";
    return [card, { component, maker }];
  }));
  let group = "all";
  let limit = 12;

  function options(select, values, placeholder) {
    if (!select) return;
    const selected = select.value;
    select.replaceChildren(new Option(placeholder, "all"));
    [...new Set(values)].sort((a, b) => a.localeCompare(b))
      .forEach(value => select.add(new Option(value, value)));
    select.value = [...select.options].some(option => option.value === selected) ? selected : "all";
  }

  function updateFacets() {
    const groupCards = cards.filter(card => group === "all" || card.dataset.part === group);
    options(type, groupCards.map(card => metadata.get(card).component), "All components");
    const typed = groupCards.filter(card => !type || type.value === "all" || metadata.get(card).component === type.value);
    options(brand, typed.map(card => metadata.get(card).maker), "All brands");
  }

  function writeLocation() {
    const url = new URL(location.href);
    url.hash = hashes[group];
    for (const [key, value] of [["partType", type?.value], ["partBrand", brand?.value]]) {
      if (value && value !== "all") url.searchParams.set(key, value);
      else url.searchParams.delete(key);
    }
    history.replaceState(null, "", url);
  }

  function render() {
    const terms = (search?.value || "").toLowerCase().trim().split(/\s+/).filter(Boolean);
    const matches = cards.filter(card => (group === "all" || card.dataset.part === group)
      && (!type || type.value === "all" || metadata.get(card).component === type.value)
      && (!brand || brand.value === "all" || metadata.get(card).maker === brand.value)
      && terms.every(term => (card.textContent + " " + (card.dataset.keywords || "")).toLowerCase().includes(term)));
    const visible = new Set(matches.slice(0, limit));
    cards.forEach(card => {
      card.hidden = !visible.has(card);
      if (!card.hidden) card.classList.add("is-visible");
    });
    buttons.forEach(button => {
      const active = button.dataset.partFilter === group;
      button.classList.toggle("is-active", active);
      button.setAttribute("aria-pressed", String(active));
    });
    if (count) count.textContent = `Showing ${visible.size} of ${matches.length} parts`;
    if (more) more.hidden = visible.size >= matches.length;
    if (empty) empty.hidden = matches.length > 0;
  }

  function readLocation() {
    group = Object.keys(hashes).find(key => location.hash === "#" + hashes[key]) || "all";
    limit = 12;
    const params = new URLSearchParams(location.search);
    if (type) type.value = "all";
    if (brand) brand.value = "all";
    updateFacets();
    if (type && params.has("partType")) type.value = params.get("partType");
    if (type && !type.value) type.value = "all";
    updateFacets();
    if (brand && params.has("partBrand")) brand.value = params.get("partBrand");
    if (brand && !brand.value) brand.value = "all";
    render();
  }

  buttons.forEach(button => button.addEventListener("click", () => {
    group = button.dataset.partFilter;
    limit = 12;
    if (type) type.value = "all";
    if (brand) brand.value = "all";
    updateFacets();
    writeLocation();
    render();
  }));
  type?.addEventListener("change", () => {
    limit = 12;
    if (brand) brand.value = "all";
    updateFacets();
    writeLocation();
    render();
  });
  brand?.addEventListener("change", () => { limit = 12; writeLocation(); render(); });
  reset?.addEventListener("click", () => {
    group = "all";
    limit = 12;
    if (search) search.value = "";
    if (type) type.value = "all";
    if (brand) brand.value = "all";
    updateFacets();
    writeLocation();
    render();
  });
  search?.addEventListener("input", () => { limit = 12; render(); });
  more?.addEventListener("click", () => { limit += 12; render(); });
  window.addEventListener("hashchange", readLocation);
  window.addEventListener("popstate", readLocation);
  readLocation();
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
  const root = document.documentElement;
  const arriving = root.classList.contains("internal-arrival") || root.classList.contains("contact-arrival");
  const minDisplay = reducedMotion || arriving ? 0 : 300;
  const started = performance.now();
  let triggered = false;

  const finish = () => {
    if (triggered) return;
    triggered = true;
    const preloader = $("#preloader");
    if (preloader) preloader.classList.add("is-done");
    const fallback = arriving && !reducedMotion && !("onpagereveal" in window);
    root.classList.remove("preload-lock", "internal-arrival");
    if (fallback) {
      root.classList.add("page-enter");
      window.setTimeout(() => root.classList.remove("page-enter"), 250);
    }
    window.dispatchEvent(new Event("site-ready"));
    if (preloader) setTimeout(() => preloader.remove(), 400);
  };

  const trigger = () => {
    const wait = Math.max(0, minDisplay - (performance.now() - started));
    setTimeout(finish, wait);
  };

  // The page is usable once the DOM is ready. Images can continue loading.
  trigger();
}

/* ------------------------------------------------------------------ */
/*  9b. Pre-select the form from a link like /?service=print#contact  */
/* ------------------------------------------------------------------ */

const SERVICE_SLUGS = {
  repair: "Laptop / desktop repair",
  print: "Printer repair",
  refill: "Toner / ink refill",
  visit: "On-site visit",
  buy: "Buy a product or part",};

function initQueryPrefill() {
  const select = $("#f-need");
  if (!select) return;
  const params = new URLSearchParams(window.location.search);
  const raw = params.get("service") || params.get("need");
  if (!raw) return;
  const model = params.get("model");
  const message = $("#f-message");
  if (model && message && !message.value) {
    message.value = `I'd like to enquire about ${model}. Please share availability and pricing.`;
  }
  const value = SERVICE_SLUGS[raw] || raw;
  if ([...select.options].some((option) => option.value === value)) {
    select.value = value;
    select.dispatchEvent(new Event("change", { bubbles: true }));
    select.classList.add("is-prefilled");
  }
}

/* ------------------------------------------------------------------ */
/*  10. Boot                                                           */
/* ------------------------------------------------------------------ */

const NAV_DROPDOWNS = {
  "/sales": {
    label: "Sales",
    items: [
      { label: "Laptops & PCs", note: "Browse laptops, desktops and brands", href: "/laptops", img: "/img/product-laptop.jpg", alt: "A business laptop" },
      { label: "Printers", note: "Laser, inkjet & all-in-one", href: "/printers", img: "/img/product-printer-laser.jpg", alt: "A laser printer" },
      { label: "Parts & accessories", note: "RAM, storage and replacement parts", href: "/parts", img: "/img/product-ram.jpg", alt: "RAM modules and an SSD" },
    ],
    links: [
      { label: "Full sales page", href: "/sales" },
    ],
  },
  "/services": {
    label: "Services",
    items: [
      { label: "Laptops & computers", note: "Repair, setup & upgrades", href: "/services#laptops", img: "/img/service-repair.jpg", alt: "A laptop opened on a repair bench" },
      { label: "Printers", note: "Repair, service & setup", href: "/services#printers", img: "/img/service-print.jpg", alt: "A printer being serviced on a bench" },
      { label: "Upgrades & fitting", note: "Install and test replacement parts", href: "/services#parts", img: "/img/product-ram.jpg", alt: "RAM modules and an SSD" },
      { label: "Ink & toner refilling", note: "Cartridge options and refill service", href: "/refills", img: "/img/refill-lab.jpg", alt: "Cartridges at a refill bench" },
    ],
    links: [
      { label: "Full services page", href: "/services" },
      { label: "Book an on-site visit", href: "/?service=repair#contact" },
    ],
  },
};

function initNavDropdowns() {
  const nav = $(".primary-nav");
  if (!nav) return;
  const mobileNav = $("#mobile-menu");
  const drops = [];

  const closeAll = (except) => {
    drops.forEach((drop) => {
      if (drop !== except) drop.setOpen(false);
    });
  };

  Object.entries(NAV_DROPDOWNS).forEach(([href, data]) => {
    const link = $$(":scope > a", nav).find((a) => a.getAttribute("href") === href);
    if (!link) return;
    const key = href.replace(/^\//, "");

    const wrap = document.createElement("div");
    wrap.className = "nav-drop";
    link.parentNode.insertBefore(wrap, link);
    const toggle = document.createElement("button");
    toggle.type = "button";
    toggle.className = "nav-drop__toggle";
    toggle.setAttribute("aria-expanded", "false");
    toggle.setAttribute("aria-controls", `nav-drop-${key}`);
    if (link.classList.contains("is-active") || data.items.some((item) => item.href.split("#")[0] === window.location.pathname)) {
      toggle.classList.add("is-active");
    }
    toggle.innerHTML = `${data.label}<svg class="icon" aria-hidden="true"><use href="#i-chev" /></svg>`;
    link.remove();
    wrap.appendChild(toggle);

    const panel = document.createElement("div");
    panel.className = "nav-drop__panel";
    panel.id = `nav-drop-${key}`;
    panel.innerHTML = `
      <div class="nav-drop__grid">
        ${data.items
          .map(
            (item) => `
          <a class="nav-drop__item" href="${item.href}"${item.href === window.location.pathname ? ' aria-current="page"' : ""}>
            <span class="nav-drop__thumb"><img src="${item.img}" alt="${item.alt}" width="200" height="150" loading="lazy" decoding="async" /></span>
            <span class="nav-drop__text"><strong>${item.label}</strong><small>${item.note}</small></span>
          </a>`
          )
          .join("")}
      </div>
      <div class="nav-drop__foot">
        ${data.links.map((l) => `<a href="${l.href}">${l.label} ${icon("arrow")}</a>`).join("")}
      </div>`;
    const currentPage = panel.querySelector(`.nav-drop__foot a[href="${href}"]`);
    if (currentPage && window.location.pathname === href) currentPage.setAttribute("aria-current", "page");
    wrap.appendChild(panel);

    const setOpen = (open) => {
      if (open) closeAll(wrap);
      wrap.classList.toggle("is-open", open);
      toggle.setAttribute("aria-expanded", String(open));
    };
    drops.push({ wrap, setOpen });

    toggle.addEventListener("click", () => {
      setOpen(!wrap.classList.contains("is-open"));
    });

    wrap.addEventListener("keydown", (event) => {
      if (event.key === "Escape" && wrap.classList.contains("is-open")) {
        setOpen(false);
        toggle.focus();
      }
    });

    wrap.addEventListener("focusout", (event) => {
      if (!wrap.contains(event.relatedTarget)) setOpen(false);
    });

    panel.addEventListener("click", (event) => {
      if (event.target.closest("a")) setOpen(false);
    });
  });

  document.addEventListener("click", (event) => {
    drops.forEach((drop) => {
      if (!drop.wrap.contains(event.target)) drop.setOpen(false);
    });
  });

  // Collapse category links into native, keyboard-accessible mobile menus.
  if (mobileNav) {
    Object.entries(NAV_DROPDOWNS).forEach(([href, data]) => {
      const link = $$("a", mobileNav).find((a) => a.getAttribute("href") === href);
      if (!link) return;
      const details = document.createElement("details");
      details.className = "mobile-category";
      const summary = document.createElement("summary");
      summary.innerHTML = link.innerHTML + `<svg class="icon" aria-hidden="true"><use href="#i-chev" /></svg>`;
      const sub = document.createElement("div");
      sub.className = "mobile-category__links";
      sub.innerHTML = `<a href="${href}">All ${data.label.toLowerCase()}</a>` +
        data.items.map((item) => `<a href="${item.href}">${item.label}</a>`).join("");
      const current = data.items.find(item => item.href.split("#")[0] === window.location.pathname);
      if (current || window.location.pathname === href) details.classList.add("is-active");
      sub.querySelectorAll("a").forEach(a => {
        if (a.getAttribute("href") === window.location.pathname) a.setAttribute("aria-current", "page");
      });
      details.append(summary, sub);
      link.replaceWith(details);
    });
    mobileNav.addEventListener("click", (event) => {
      if (event.target.closest("a")) closeMenu();
    });
    mobileNav.addEventListener("toggle", (event) => {
      if (!event.target.matches(".mobile-category[open]")) return;
      $$(".mobile-category", mobileNav).forEach((item) => {
        if (item !== event.target) item.open = false;
      });
    }, true);
  }
}

function initHeroDevices() {
  const stage = $("#hero-stage");
  const controls = $(".hero-devices");
  if (!stage || !controls) return;
  const links = $$("[data-hero-device]", controls);
  const note = $(".hero-devices__note", controls);
  let hovered = null;
  let focused = null;
  let canvasHover = null;
  let current;

  function update() {
    const id = hovered || focused || canvasHover;
    if (id === current) return;
    current = id;
    const link = links.find((item) => item.dataset.heroDevice === id);
    links.forEach((item) => item.classList.toggle("is-highlighted", item === link));
    if (note) note.textContent = link?.dataset.description || "Explore the devices and services.";
    stage.dispatchEvent(new CustomEvent("hero-device-focus", { detail: id }));
  }

  links.forEach((link) => {
    const id = link.dataset.heroDevice;
    link.addEventListener("pointerenter", (event) => {
      if (event.pointerType !== "touch") { hovered = id; update(); }
    });
    link.addEventListener("pointerleave", () => { hovered = null; update(); });
    link.addEventListener("focus", () => { focused = id; update(); });
    link.addEventListener("blur", () => { focused = null; update(); });
  });
  stage.addEventListener("hero-device-hover", (event) => {
    canvasHover = event.detail;
    update();
  });
  update();
}

function boot() {
  initPreloader();
  injectArt();
  initNavDropdowns();
  initHeader();
  initScrollEffects();
  initReveals();
  initServices();
  initRefills();
  initShop();
  initProductCatalog({ prefix: "device", category: "device", hashes: { all: "catalog", laptops: "laptops", pcs: "pcs" } });
  initProductCatalog({ prefix: "printer", category: "printer", hashes: { all: "printers", ink: "ink-tank", laser: "laser", dot: "dot-matrix", thermal: "thermal" } });
  initPartsCatalog();
  initCrew();
  initContactForm();
  initQueryPrefill();
  initHeroDevices();

  const year = $("#year");
  if (year) year.textContent = String(new Date().getFullYear());

  const stage = $("#hero-stage");
  if (stage) {
    afterPreloader(() => import("./scene.js").then(({ initHeroScene }) => {
      initHeroScene(stage);
    }).catch((error) => {
      stage.classList.add("no-webgl");
      console.warn("3D hero could not start; showing the illustrated fallback.", error);
    }));
  }
}

if (document.readyState === "loading") {
  document.addEventListener("DOMContentLoaded", boot, { once: true });
} else {
  boot();
}
