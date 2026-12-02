// ===== Languages: English (written in the HTML) and German (below) =====
// Elements are marked in the HTML:
//   data-i18n="key"            -> translated text
//   data-i18n-html="key"       -> translated text that contains markup (<strong>, links...)
//   data-i18n-attr="alt:key"   -> translated attribute(s), separated by ";"
// The German strings below are written by me, never by visitors, so inserting them as HTML
// is safe. Text from visitors or from the AI is always inserted as plain text (see chat.js).
(() => {
  const DE = {
    "meta.title": "Luis Sautto | IT-Systeme & KI-Entwicklung",
    "meta.description": "Portfolio von Luis Sautto: IT-Systemtechniker und KI-Entwickler in Wien. Projekte mit Python, TypeScript und KI-Agenten.",

    "skip": "Zum Inhalt springen",
    "nav.label": "Hauptnavigation",
    "nav.openMenu": "Menü öffnen",
    "nav.about": "Über mich",
    "nav.experience": "Erfahrung",
    "nav.projects": "Projekte",
    "nav.skills": "Kenntnisse",
    "nav.contact": "Kontakt",
    "theme.toLight": "Zum hellen Design wechseln",
    "theme.toDark": "Zum dunklen Design wechseln",

    "hero.status": "Offen für IT- & KI-Rollen · Wien / Remote",
    "hero.hello": "Hallo, ich bin",
    "hero.role": 'IT-Systeme &amp; KI-Entwicklung <span class="accent">Python · KI · Automatisierung</span>',
    "hero.desc": "Systemtechniker mit 5 Jahren Erfahrung in IT-Administration und Support. Heute entwickle ich Anwendungen und KI-Agenten mit sauberem, getestetem Code.",
    "hero.viewProjects": "Projekte ansehen",
    "hero.downloadCv": "Lebenslauf herunterladen",
    "hero.photoAlt": "Porträt von Luis Sautto",
    "stats.label": "Kennzahlen",
    "stats.years": "Jahre in der IT",
    "stats.devicesNum": "~2.500",
    "stats.devices": "verwaltete Geräte",
    "stats.countries": "Länder mit Berufserfahrung",
    "stats.languages": "Sprachen",

    "about.title": "Über mich",
    "about.p1": "Ich bin <strong>Software- &amp; Systemingenieur</strong> mit fast 20 Jahren Berufserfahrung in Mexiko, den USA und Österreich. <strong>Davon 5 Jahre in der IT</strong>: Administration, Support und Systems Engineering, darunter 2 Jahre vollständig remote für <strong>Colgate-Palmolive</strong> in den USA. Die übrige Zeit war ich in Vertrieb, Finanzen und Marketing tätig und habe eigene Unternehmen geführt.",
    "about.p2": "Derzeit absolviere ich einen <strong>Master in KI-Entwicklung</strong> an der BIG school und entwickle Websites, KI-Agenten und Automatisierungen mit Python, Clean Architecture und Tests. Diese Kombination ist in der IT eher selten: Ich verstehe die geschäftliche Seite und weiß, wie man mit Kunden spricht.",
    "about.p3": "Wohnhaft in <strong>Wien</strong> mit unbefristeter österreichischer Arbeitserlaubnis. Spanisch als Muttersprache, Englisch fließend, Deutsch im Aufbau (A2).",

    "exp.title": "Berufserfahrung",
    "exp.d1": "04/2026 – heute",
    "exp.h1": 'Master in KI-Entwicklung · <span class="accent">BIG school</span>',
    "exp.p1": "Websites und KI-Agenten mit Python, Clean Architecture und Tests. LLMs, RAG, MCP, Docker und GitHub Actions.",
    "exp.p2": "Digitale Präsenz der Marke von Grund auf aufgebaut: Content-Strategie, Kampagnen und Influencer-Kooperationen.",
    "exp.p3": "Verantwortlich für den Lebenszyklus von ~2.500 IT-Geräten an über 40 US-Standorten und Abgleich von rund 2 Mio. USD jährlicher Leasingzahlungen mit der Finanzabteilung. Vollständig remote.",
    "exp.h4": 'IT-Administrator &amp; Support · <span class="accent">Alkemy</span>',
    "exp.p4": "Administration und Überwachung der Infrastruktur einer Ride-Sharing-Plattform. Entwicklung von Automatisierungstools in Python.",
    "exp.more": 'Den vollständigen Werdegang finden Sie in meinem <a href="docs/CV-Luis-Sautto.pdf" target="_blank" rel="noopener">Lebenslauf (PDF, Englisch)</a>.',

    "proj.title": "Projekte",
    "proj.cvAlt": "Der CV-Assistant-Chat beantwortet eine Frage über Luis",
    "proj.cvTitle": "CV Assistant · KI-Chatbot",
    "proj.cvText": "Der Chat auf dieser Seite. Recruiter fragen nach meiner Erfahrung, und <strong>Claude antwortet ausschließlich auf Basis meines Lebenslaufs</strong>, auf Deutsch, Englisch oder Spanisch. Python-Backend mit Clean Architecture, Rate Limiting, Schutz vor Prompt Injection, 41 Tests und CI, bereitgestellt auf Vercel.",
    "proj.try": "Ausprobieren →",
    "proj.taskAlt": "Terminal mit dem Menü des Smart Task Manager",
    "proj.taskText": "Python-Kommandozeilen-App zur Aufgabenverwaltung mit JSON-Speicherung. Sie nutzt die OpenAI API, um <strong>komplexe Aufgaben automatisch in einfache, umsetzbare Teilaufgaben zu zerlegen</strong>.",
    "proj.pedidoAlt": "Terminal mit der erfolgreich durchlaufenen Testsuite von PedidoExpress",
    "proj.pedidoTitle": "PedidoExpress · SOLID-Refactoring",
    "proj.pedidoText": "Refactoring des Bestellservices eines Onlineshops, aufgeteilt in Module mit jeweils einer Verantwortung (<strong>SRP</strong>). Neue Kundentypen, Zahlungsarten und Rechnungsformate kommen als neue Dateien hinzu, ohne bestehenden Code zu ändern (<strong>OCP</strong>). Außerdem einen Fehler behoben, durch den bei jedem Rechnungsexport erneut E-Mails versendet wurden.",
    "proj.portfolioAlt": "Startbereich dieses Portfolios",
    "proj.portfolioTitle": "Dieses Portfolio",
    "proj.portfolioText": "Persönliche Website, von Grund auf mit HTML, CSS und JavaScript erstellt, ohne Frameworks. Responsives Design, Hell- und Dunkelmodus, bereitgestellt über GitHub Pages.",

    "skills.title": "Kenntnisse",
    "skills.dev": "Entwicklung",
    "skills.ai": "KI",
    "skills.agents": "KI-Agenten",
    "skills.it": "IT-Systeme",
    "skills.best": "Best Practices",

    "beyond.title": "Abseits des Codes",
    "beyond.intro": "Zur IT bin ich nicht über einen Hörsaal gekommen, sondern über ein Geschäft, das ich mit 17 eröffnet habe. Heute lebe ich mit meiner Frau, die Österreicherin ist, in Wien: Wir sind hierhergezogen, um in der Nähe ihrer Familie zu sein, und weil wir beide gerne reisen. In meiner Freizeit findet man mich auf dem Motorrad (ich bin ein großer Motorradfan), auf Downhill-Trails, beim MMA-Training oder im Fitnessstudio.",
    "beyond.h1": "Mein erstes Geschäft, mit 17",
    "beyond.p1": "Ich habe in Mexiko-Stadt ein Internetcafé eröffnet. Jeden Computer habe ich selbst zusammengebaut, die Betriebssysteme installiert und das Netzwerk am Laufen gehalten. Dort hat meine IT-Laufbahn begonnen.",
    "beyond.h2": "Acht Jahre hinter der Ladentheke",
    "beyond.p2": "Ich habe ein Elektronikgeschäft mit einem Team von drei Personen geführt. Durch den täglichen Verkauf von Handys und Fernsehern habe ich gelernt, Kunden zuzuhören und Technik verständlich zu erklären.",
    "beyond.h3": "Hinter den Plattentellern",
    "beyond.p3": "Techno- und Electronic-DJ in Clubs und Hotels in Mexiko-Stadt, unter anderem im W Hotel. Die Stimmung im Raum zu lesen und mich in Echtzeit anzupassen, nutze ich bis heute im User-Support.",
    "beyond.h4": "Birria-Tacos in der Pandemie",
    "beyond.p4": "Als alles schließen musste, habe ich ein kleines mexikanisches Food-Business gegründet. Schnell umzudenken, wenn Pläne scheitern, lernt man in keinem Kurs.",

    "contact.title": "Kontakt",
    "contact.text": "Sie haben eine Stelle zu besetzen oder möchten über ein Projekt sprechen? Schreiben Sie mir, ich antworte schnell.",
    "contact.button": "E-Mail senden",
    "footer.built": "Gestaltet & entwickelt von",
    "footer.privacy": "Datenschutz & Impressum",
    "footer.privacyHref": "privacy.html#de",

    "chat.launcher": "Mit dem KI-Assistenten von Luis chatten",
    "chat.title": "Fragen zu Luis",
    "chat.subtitle": "KI-Assistent · Antworten aus seinem Lebenslauf",
    "chat.close": "Chat schließen",
    "chat.greeting": "Hallo! Ich bin der KI-Assistent von Luis. Fragen Sie mich nach seiner Erfahrung, seinen Kenntnissen oder Projekten. Sie können auf Deutsch, Englisch oder Spanisch fragen.",
    "chat.s1": "Welche IT-Erfahrung hat er?",
    "chat.s2": "Ab wann ist er verfügbar?",
    "chat.s3": "Welche KI-Projekte hat er umgesetzt?",
    "chat.placeholder": "Ihre Frage …",
    "chat.inputLabel": "Ihre Frage",
    "chat.send": "Senden",
    "chat.typing": "Der Assistent schreibt",
    "chat.note": "KI-Antworten können Fehler enthalten. Fragen werden von Anthropic verarbeitet. ",
    "chat.noteLink": "Datenschutz",
    "chat.noteHref": "privacy.html#de",
    "chat.fallback": "Etwas ist schiefgelaufen. Sie erreichen Luis direkt unter luissautto07@gmail.com.",
    "chat.timeout": "Der Assistent braucht zu lange. Bitte versuchen Sie es gleich noch einmal.",
  };

  const STORAGE_KEY = "lang";
  const english = new Map(); // element -> its original English text, HTML and attributes
  const englishMeta = {
    title: document.title,
    description: document.querySelector('meta[name="description"]')?.content ?? "",
  };
  let current = "en";

  // Priority: ?lang= in the link, then the visitor's last choice, then the browser language.
  function detectLanguage() {
    const fromLink = new URLSearchParams(location.search).get("lang");
    if (fromLink === "de" || fromLink === "en") return fromLink;
    const saved = localStorage.getItem(STORAGE_KEY);
    if (saved === "de" || saved === "en") return saved;
    return (navigator.language || "").toLowerCase().startsWith("de") ? "de" : "en";
  }

  function remember(el) {
    if (english.has(el)) return;
    const attrs = {};
    (el.dataset.i18nAttr || "").split(";").filter(Boolean).forEach((pair) => {
      const [attr] = pair.split(":");
      attrs[attr] = el.getAttribute(attr);
    });
    english.set(el, { text: el.textContent, html: el.innerHTML, attrs });
  }

  /** Text for a key in the current language; the English fallback is used for "en". */
  function t(key, englishText) {
    return current === "de" && key in DE ? DE[key] : englishText;
  }

  /** Current-language text of a marked element (used by the counters in main.js). */
  function textFor(el) {
    remember(el);
    return t(el.dataset.i18n, english.get(el).text);
  }

  function apply(lang) {
    current = lang;
    document.documentElement.lang = lang;

    document.querySelectorAll("[data-i18n], [data-i18n-html], [data-i18n-attr]").forEach((el) => {
      remember(el);
      const en = english.get(el);
      if (el.dataset.i18n) el.textContent = t(el.dataset.i18n, en.text);
      if (el.dataset.i18nHtml) el.innerHTML = t(el.dataset.i18nHtml, en.html);
      (el.dataset.i18nAttr || "").split(";").filter(Boolean).forEach((pair) => {
        const [attr, key] = pair.split(":");
        el.setAttribute(attr, t(key, en.attrs[attr]));
      });
    });

    document.title = t("meta.title", englishMeta.title);
    document.querySelector('meta[name="description"]')?.setAttribute("content", t("meta.description", englishMeta.description));

    // The button offers the *other* language, labelled in that language.
    const toggle = document.querySelector(".lang-toggle");
    if (toggle) {
      toggle.textContent = lang === "de" ? "EN" : "DE";
      toggle.lang = lang === "de" ? "en" : "de";
      toggle.setAttribute("aria-label", lang === "de" ? "Show in English" : "Auf Deutsch anzeigen");
    }
    document.dispatchEvent(new CustomEvent("i18n:change", { detail: { lang } }));
  }

  function setLanguage(lang) {
    localStorage.setItem(STORAGE_KEY, lang);
    apply(lang);
  }

  /** Keys used in the HTML that have no German translation (used by the tests). */
  function missing() {
    const keys = new Set();
    document.querySelectorAll("[data-i18n], [data-i18n-html], [data-i18n-attr]").forEach((el) => {
      if (el.dataset.i18n) keys.add(el.dataset.i18n);
      if (el.dataset.i18nHtml) keys.add(el.dataset.i18nHtml);
      (el.dataset.i18nAttr || "").split(";").filter(Boolean).forEach((p) => keys.add(p.split(":")[1]));
    });
    return [...keys].filter((k) => !(k in DE));
  }

  window.i18n = { t, textFor, missing, get lang() { return current; } };

  // Runs after every deferred script, so the chat widget already exists.
  document.addEventListener("DOMContentLoaded", () => {
    apply(detectLanguage());
    document.querySelector(".lang-toggle")?.addEventListener("click", () =>
      setLanguage(current === "de" ? "en" : "de")
    );
  });
})();
