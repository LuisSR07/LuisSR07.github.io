// ===== CV Assistant: chat widget =====
// Talks to the cv-assistant backend (FastAPI on Vercel): https://github.com/LuisSR07/cv-assistant
// There are no secrets in this file. The API key lives only on the server.
(() => {
  // On localhost we talk to the backend running on this machine, otherwise to Vercel.
  const IS_LOCAL = ["localhost", "127.0.0.1"].includes(location.hostname);
  // Locally, use the same host name as the page (localhost or 127.0.0.1): the browser treats
  // them as different origins, and the backend's CORS list must match the page exactly.
  const API_URL = IS_LOCAL
    ? `http://${location.hostname}:8001/chat`
    : "https://cv-assistant-one.vercel.app/chat";

  const MAX_QUESTION_LENGTH = 500; // Same limit as the backend.
  const MAX_HISTORY = 10; // The backend keeps the last 10 messages, so we never send more.
  // The backend rejects history messages longer than this. A long answer is still shown in
  // full; only the copy kept as conversation memory is shortened.
  const MAX_HISTORY_MESSAGE_LENGTH = 2000;
  const TIMEOUT_MS = 70000; // The backend gives up on Claude after 60 s; we wait a bit longer.

  const GREETING =
    "Hi! I'm Luis's AI assistant. Ask me about his experience, skills or projects. " +
    "You can ask in English, Deutsch or Español.";
  // [translation key, English text]. German is in i18n.js.
  const SUGGESTIONS = [
    ["chat.s1", "What's his IT experience?"],
    ["chat.s2", "Is he available to start?"],
    ["chat.s3", "What AI projects has he built?"],
  ];
  const FALLBACK_ERROR =
    "Something went wrong. You can reach Luis directly at luissautto07@gmail.com.";

  // Translation helper: German when the page is in German, the English text otherwise.
  const tr = (key, english) => (window.i18n ? window.i18n.t(key, english) : english);

  // The conversation so far, sent with every question so the assistant keeps context.
  const history = [];

  // ----- Small helper to create elements -----
  function el(tag, attributes = {}, text = "") {
    const element = document.createElement(tag);
    Object.entries(attributes).forEach(([name, value]) => element.setAttribute(name, value));
    // textContent, never innerHTML: the text may come from a visitor or from the AI,
    // so it is always shown as plain text and can never run as code (prevents XSS).
    if (text) element.textContent = text;
    return element;
  }

  const ICON_CHAT = '<svg viewBox="0 0 24 24" width="20" height="20" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round" stroke-linejoin="round" aria-hidden="true" focusable="false"><path d="M21 15a2 2 0 0 1-2 2H8l-5 4V5a2 2 0 0 1 2-2h14a2 2 0 0 1 2 2z"/></svg>';
  const ICON_CLOSE = '<svg viewBox="0 0 24 24" width="20" height="20" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round" stroke-linejoin="round" aria-hidden="true" focusable="false"><path d="M18 6 6 18M6 6l12 12"/></svg>';
  const ICON_SEND = '<svg viewBox="0 0 24 24" width="20" height="20" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round" stroke-linejoin="round" aria-hidden="true" focusable="false"><path d="M22 2 11 13M22 2l-7 20-4-9-9-4z"/></svg>';

  // ----- Build the widget -----
  const launcher = el("button", {
    type: "button",
    class: "chat-launcher",
    "aria-label": "Chat with Luis's AI assistant",
    "data-i18n-attr": "aria-label:chat.launcher",
    "aria-controls": "chat",
    "aria-expanded": "false",
  });
  launcher.innerHTML = ICON_CHAT; // static markup, no user input

  const panel = el("section", { id: "chat", class: "chat", "aria-label": "Chat with Luis's AI assistant", "data-i18n-attr": "aria-label:chat.launcher" });
  panel.hidden = true;

  const header = el("div", { class: "chat__header" });
  const titles = el("div");
  titles.append(
    el("h2", { class: "chat__title", "data-i18n": "chat.title" }, "Ask about Luis"),
    el("p", { class: "chat__subtitle", "data-i18n": "chat.subtitle" }, "AI assistant · answers from his CV"),
  );
  const closeBtn = el("button", { type: "button", class: "chat__close", "aria-label": "Close chat", "data-i18n-attr": "aria-label:chat.close" });
  closeBtn.innerHTML = ICON_CLOSE;
  header.append(titles, closeBtn);

  // role="log" + aria-live: screen readers announce each new message.
  const messages = el("div", { class: "chat__messages", role: "log", "aria-live": "polite" });

  const suggestions = el("div", { class: "chat__suggestions" });
  SUGGESTIONS.forEach(([key, question]) => {
    const chip = el("button", { type: "button", class: "chat__chip", "data-i18n": key }, question);
    // Read the text on click: it may have been translated since the chip was created.
    chip.addEventListener("click", () => ask(chip.textContent));
    suggestions.append(chip);
  });

  const form = el("form", { class: "chat__form" });
  const input = el("input", {
    type: "text",
    class: "chat__input",
    placeholder: "Type your question…",
    maxlength: String(MAX_QUESTION_LENGTH),
    autocomplete: "off",
    "aria-label": "Your question",
    "data-i18n-attr": "placeholder:chat.placeholder;aria-label:chat.inputLabel",
  });
  const sendBtn = el("button", { type: "submit", class: "chat__send", "aria-label": "Send", "data-i18n-attr": "aria-label:chat.send" });
  sendBtn.innerHTML = ICON_SEND;
  form.append(input, sendBtn);

  // Privacy notice: visitors should know where their questions go before they type.
  const note = el("p", { class: "chat__note" });
  note.append(
    el("span", { "data-i18n": "chat.note" }, "AI answers can contain mistakes. Questions are processed by Anthropic. "),
    el("a", { href: "privacy.html", "data-i18n": "chat.noteLink", "data-i18n-attr": "href:chat.noteHref" }, "Privacy"),
  );

  panel.append(header, messages, suggestions, form, note);
  document.body.append(launcher, panel);

  addMessage("assistant", GREETING).dataset.i18n = "chat.greeting";

  // ----- Messages -----
  function addMessage(role, text, extraClass = "") {
    const bubble = el("p", { class: `chat__msg chat__msg--${role} ${extraClass}`.trim() }, text);
    messages.append(bubble);
    messages.scrollTop = messages.scrollHeight;
    return bubble;
  }

  function showTyping() {
    const typing = el("p", { class: "chat__msg chat__msg--assistant chat__typing", "aria-label": tr("chat.typing", "Assistant is typing") });
    typing.append(el("span"), el("span"), el("span"));
    messages.append(typing);
    messages.scrollTop = messages.scrollHeight;
    return typing;
  }

  function setBusy(busy) {
    input.disabled = busy;
    sendBtn.disabled = busy;
    suggestions.querySelectorAll("button").forEach((chip) => (chip.disabled = busy));
  }

  // ----- Talking to the backend -----
  async function ask(rawQuestion) {
    const question = rawQuestion.trim();
    if (!question || sendBtn.disabled) return;

    suggestions.hidden = true; // Suggestions are only for the first question.
    addMessage("user", question);
    input.value = "";
    setBusy(true);
    const typing = showTyping();

    try {
      const answer = await fetchAnswer(question);
      addMessage("assistant", answer);
      // Only successful turns go into the history.
      history.push(
        { role: "user", content: question },
        { role: "assistant", content: answer.slice(0, MAX_HISTORY_MESSAGE_LENGTH) },
      );
    } catch (error) {
      addMessage("assistant", error.message, "chat__msg--error");
    } finally {
      typing.remove();
      setBusy(false);
      input.focus();
    }
  }

  async function fetchAnswer(question) {
    // AbortController lets us cancel the request if it takes too long.
    const controller = new AbortController();
    const timer = setTimeout(() => controller.abort(), TIMEOUT_MS);

    try {
      const response = await fetch(API_URL, {
        method: "POST",
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify({ question, history: history.slice(-MAX_HISTORY) }),
        signal: controller.signal,
      });
      const data = await response.json().catch(() => ({}));

      if (response.ok && typeof data.answer === "string") return data.answer;
      // The backend sends friendly messages for known errors (limit reached, service down...).
      throw new Error(typeof data.detail === "string" ? data.detail : tr("chat.fallback", FALLBACK_ERROR));
    } catch (error) {
      if (error.name === "AbortError") {
        throw new Error(tr("chat.timeout", "The assistant is taking too long. Please try again in a moment."));
      }
      // Network failures (offline, blocked by CORS...) have technical messages: show ours to the
      // visitor, and keep the real cause in the browser console for whoever debugs it.
      if (error instanceof TypeError) {
        console.warn("Chat: could not reach the assistant API at", API_URL, error);
        throw new Error(tr("chat.fallback", FALLBACK_ERROR));
      }
      throw error;
    } finally {
      clearTimeout(timer);
    }
  }

  // ----- Open / close -----
  function openChat() {
    panel.hidden = false;
    launcher.setAttribute("aria-expanded", "true");
    input.focus();
  }

  function closeChat() {
    panel.hidden = true;
    launcher.setAttribute("aria-expanded", "false");
    launcher.focus();
  }

  launcher.addEventListener("click", () => (panel.hidden ? openChat() : closeChat()));
  closeBtn.addEventListener("click", closeChat);
  panel.addEventListener("keydown", (event) => {
    if (event.key === "Escape") closeChat();
  });
  form.addEventListener("submit", (event) => {
    event.preventDefault(); // Stop the browser from reloading the page.
    ask(input.value);
  });

  // Any element with data-open-chat (like "Try it" on the project card) opens the chat.
  document.querySelectorAll("[data-open-chat]").forEach((button) =>
    button.addEventListener("click", openChat)
  );
})();
