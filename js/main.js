// ===== Current year in the footer =====
document.getElementById("year").textContent = new Date().getFullYear();

// ===== Mobile menu =====
const toggle = document.querySelector(".nav__toggle");
const links = document.querySelector(".nav__links");

toggle.addEventListener("click", () => {
  const isOpen = links.classList.toggle("open");
  toggle.setAttribute("aria-expanded", isOpen);
});

// Close the menu when a link is clicked
links.querySelectorAll("a").forEach((link) =>
  link.addEventListener("click", () => {
    links.classList.remove("open");
    toggle.setAttribute("aria-expanded", "false");
  })
);

// ===== Light / dark theme (remembered between visits) =====
const themeBtn = document.querySelector(".theme-toggle");

// The initial theme is already applied by the <head> script; here we only sync the button.
const tr = (key, english) => (window.i18n ? window.i18n.t(key, english) : english);

const ICON_SUN = '<svg viewBox="0 0 24 24" width="20" height="20" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round" stroke-linejoin="round" aria-hidden="true" focusable="false"><circle cx="12" cy="12" r="4"/><path d="M12 2v2M12 20v2M4.93 4.93l1.41 1.41M17.66 17.66l1.41 1.41M2 12h2M20 12h2M4.93 19.07l1.41-1.41M17.66 6.34l1.41-1.41"/></svg>';
const ICON_MOON = '<svg viewBox="0 0 24 24" width="20" height="20" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round" stroke-linejoin="round" aria-hidden="true" focusable="false"><path d="M21 12.8A9 9 0 1 1 11.2 3a7 7 0 0 0 9.8 9.8z"/></svg>';

function updateThemeButton(theme) {
  themeBtn.innerHTML = theme === "light" ? ICON_MOON : ICON_SUN; // static markup, no user input
  themeBtn.setAttribute("aria-label", theme === "light"
    ? tr("theme.toDark", "Switch to dark theme")
    : tr("theme.toLight", "Switch to light theme"));
}

function setTheme(theme) {
  document.documentElement.setAttribute("data-theme", theme);
  localStorage.setItem("theme", theme);
  updateThemeButton(theme);
}

updateThemeButton(document.documentElement.getAttribute("data-theme"));

themeBtn.addEventListener("click", () => {
  const current = document.documentElement.getAttribute("data-theme");
  setTheme(current === "light" ? "dark" : "light");
});

// When the language changes (see i18n.js), translate the button's label too.
document.addEventListener("i18n:change", () =>
  updateThemeButton(document.documentElement.getAttribute("data-theme"))
);

// Respect the visitor's system setting: no movement if they asked for less motion.
const reduceMotion = matchMedia("(prefers-reduced-motion: reduce)").matches;

// ===== Reveal-on-scroll animation (cards appear one after another) =====
const revealEls = document.querySelectorAll(".section, .card, .skills__group, .beyond__item");
revealEls.forEach((el) => el.classList.add("reveal"));

const observer = new IntersectionObserver(
  (entries) => {
    // Cards that come into view together appear one after another: a cascade.
    let cascade = 0;
    entries.forEach((entry) => {
      if (!entry.isIntersecting) return;
      const el = entry.target;
      if (el.matches(".card, .skills__group, .beyond__item")) {
        el.style.transitionDelay = `${cascade++ * 120}ms`;
        // Once it has appeared, remove the delay so hover effects react instantly.
        el.addEventListener("transitionend", function clear(event) {
          if (event.target !== el) return; // Ignore transitions of elements inside the card.
          el.style.transitionDelay = "";
          el.removeEventListener("transitionend", clear);
        });
      }
      el.classList.add("visible");
      observer.unobserve(el);
    });
  },
  { threshold: 0.1 }
);

revealEls.forEach((el) => observer.observe(el));

// ===== Experience timeline: the line draws itself as you scroll =====
const timeline = document.querySelector(".timeline");
const timelineItems = timeline ? [...timeline.querySelectorAll(".timeline__item")] : [];

function updateTimeline() {
  const box = timeline.getBoundingClientRect();
  // The tip of the line follows a point at 60% of the screen height.
  const tip = innerHeight * 0.6 - box.top;
  const progress = Math.min(Math.max(tip / box.height, 0), 1);
  timeline.style.setProperty("--progress", progress.toFixed(3));

  // An item lights up when the tip of the line reaches its dot.
  timelineItems.forEach((item) => item.classList.toggle("lit", item.offsetTop + 10 <= tip));
}

if (timeline) {
  if (reduceMotion) {
    timelineItems.forEach((item) => item.classList.add("lit"));
  } else {
    // requestAnimationFrame: update at most once per screen refresh, not on every scroll event.
    let pending = false;
    const onScroll = () => {
      if (pending) return;
      pending = true;
      requestAnimationFrame(() => {
        updateTimeline();
        pending = false;
      });
    };
    addEventListener("scroll", onScroll, { passive: true });
    addEventListener("resize", onScroll);
    updateTimeline();
  }
}

// ===== Key figures count up when they appear =====
function countUp(el) {
  // "~2,500" (English) or "~2.500" (German) -> prefix "~", target 2500.
  const original = el.textContent;
  const match = original.match(/^(\D*)([\d.,]+)(.*)$/);
  if (!match) return;
  const [, prefix, digits, suffix] = match;
  const target = Number(digits.replace(/[.,]/g, ""));
  const duration = 1500;
  const start = performance.now();

  function frame(now) {
    const t = Math.min((now - start) / duration, 1);
    const eased = 1 - Math.pow(1 - t, 3); // Fast at first, gentle at the end.
    // Thousands separator of the current page language: 2,500 in English, 2.500 in German.
    const locale = document.documentElement.lang === "de" ? "de-DE" : "en-US";
    el.textContent = prefix + Math.round(target * eased).toLocaleString(locale) + suffix;
    if (t < 1) requestAnimationFrame(frame);
    // The final text comes from the translations, in case the language changed meanwhile.
    else el.textContent = el.dataset.i18n && window.i18n ? window.i18n.textFor(el) : original;
  }
  requestAnimationFrame(frame);
}

// Start after DOMContentLoaded, once i18n.js has put the numbers in the right language.
if (!reduceMotion) document.addEventListener("DOMContentLoaded", () => {
  const statsObserver = new IntersectionObserver(
    (entries) => {
      entries.forEach((entry) => {
        if (entry.isIntersecting) {
          countUp(entry.target);
          statsObserver.unobserve(entry.target);
        }
      });
    },
    { threshold: 0.6 }
  );
  document.querySelectorAll(".stats strong").forEach((el) => statsObserver.observe(el));
});
