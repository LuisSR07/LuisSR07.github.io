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
function updateThemeButton(theme) {
  const next = theme === "light" ? "dark" : "light";
  themeBtn.textContent = theme === "light" ? "🌙" : "☀️";
  themeBtn.setAttribute("aria-label", `Switch to ${next} theme`);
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
  // "~2,500" -> prefix "~", target 2500. The final text is always the original one.
  const original = el.textContent;
  const match = original.match(/^(\D*)([\d,]+)(.*)$/);
  if (!match) return;
  const [, prefix, digits, suffix] = match;
  const target = Number(digits.replace(/,/g, ""));
  const duration = 1500;
  const start = performance.now();

  function frame(now) {
    const t = Math.min((now - start) / duration, 1);
    const eased = 1 - Math.pow(1 - t, 3); // Fast at first, gentle at the end.
    el.textContent = prefix + Math.round(target * eased).toLocaleString("en-US") + suffix;
    if (t < 1) requestAnimationFrame(frame);
    else el.textContent = original;
  }
  requestAnimationFrame(frame);
}

if (!reduceMotion) {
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
}
