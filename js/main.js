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

// ===== Reveal-on-scroll animation =====
const revealEls = document.querySelectorAll(".section, .card");
revealEls.forEach((el) => el.classList.add("reveal"));

const observer = new IntersectionObserver(
  (entries) => {
    entries.forEach((entry) => {
      if (entry.isIntersecting) {
        entry.target.classList.add("visible");
        observer.unobserve(entry.target);
      }
    });
  },
  { threshold: 0.1 }
);

revealEls.forEach((el) => observer.observe(el));
