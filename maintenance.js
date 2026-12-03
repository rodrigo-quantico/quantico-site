// maintenance.js
// Site-wide "we're on a break" modal. Always uses the dark-mode palette,
// regardless of the user's appearance setting. Text is translated through
// translations.js (data-i18n keys "maintenance.*"), so load this file after it.
(function () {
  const EMAIL = "admin@quantico.gt";

  const style = document.createElement("style");
  style.textContent = `
    #maintenance-modal {
      position: fixed;
      inset: 0;
      z-index: 9999;
      display: flex;
      align-items: center;
      justify-content: center;
      padding: 1.5rem;
      background: rgba(20, 18, 16, 0.75);
      backdrop-filter: blur(6px);
      -webkit-backdrop-filter: blur(6px);
      font-family: Roboto, Manrope, sans-serif;
    }
    #maintenance-modal .mm-card {
      position: relative;
      width: 100%;
      max-width: 32rem;
      background: #2a2723;           /* card-dark */
      color: #ffffff;                /* text-dark */
      border: 1px solid rgba(200, 186, 141, 0.15); /* helper */
      border-radius: 1.5rem;
      padding: 2.5rem 2rem 2rem;
      box-shadow: 0 25px 50px -12px rgba(0, 0, 0, 0.5);
      text-align: center;
    }
    #maintenance-modal .mm-lang {
      position: absolute;
      top: 1rem;
      right: 1rem;
      display: inline-flex;
      gap: 0.25rem;
      padding: 0.25rem;
      border-radius: 9999px;
      background: rgba(255, 255, 255, 0.06);
    }
    #maintenance-modal .mm-lang button {
      border: 0;
      cursor: pointer;
      font: inherit;
      font-size: 0.8125rem;
      font-weight: 600;
      line-height: 1;
      padding: 0.45rem 0.75rem;
      border-radius: 9999px;
      color: rgba(255, 255, 255, 0.7);
      background: transparent;
      transition: background-color 0.2s, color 0.2s;
    }
    #maintenance-modal .mm-lang button:hover {
      color: #ffffff;
      background: rgba(255, 255, 255, 0.1);
    }
    #maintenance-modal .mm-lang button[aria-pressed="true"] {
      color: #ffffff;
      background: #fb693a;           /* primary */
    }
    #maintenance-modal .mm-lang button:focus-visible,
    #maintenance-modal .mm-email:focus-visible {
      outline: 2px solid #99E3D4;    /* secondary */
      outline-offset: 2px;
    }
    #maintenance-modal .mm-icon {
      width: 3.5rem;
      height: 3.5rem;
      margin: 0.5rem auto 1.25rem;
      border-radius: 1rem;
      display: flex;
      align-items: center;
      justify-content: center;
      background: rgba(251, 105, 58, 0.2);
      color: #fb693a;
    }
    #maintenance-modal h2 {
      margin: 0;
      font-size: 1.5rem;
      line-height: 1.3;
      font-weight: 700;
    }
    #maintenance-modal p {
      margin: 1rem 0 0;
      font-size: 1rem;
      line-height: 1.6;
      color: rgba(255, 255, 255, 0.8);
    }
    #maintenance-modal .mm-email {
      display: inline-block;
      margin-top: 1.5rem;
      padding: 0.75rem 1.75rem;
      border-radius: 9999px;
      background: #fb693a;
      color: #ffffff;
      font-weight: 600;
      text-decoration: none;
      transition: opacity 0.2s;
    }
    #maintenance-modal .mm-email:hover { opacity: 0.9; }
    body.mm-open { overflow: hidden; }
  `;
  document.head.appendChild(style);

  const modal = document.createElement("div");
  modal.id = "maintenance-modal";
  modal.setAttribute("role", "dialog");
  modal.setAttribute("aria-modal", "true");
  modal.setAttribute("aria-labelledby", "mm-title");
  modal.setAttribute("aria-describedby", "mm-body");
  modal.innerHTML = `
    <div class="mm-card">
      <div class="mm-lang" role="group" aria-label="Language">
        <button type="button" data-mm-lang="en" aria-pressed="false">EN</button>
        <button type="button" data-mm-lang="es" aria-pressed="false">ES</button>
      </div>
      <div class="mm-icon" aria-hidden="true">
        <svg width="28" height="28" viewBox="0 0 24 24" fill="none" stroke="currentColor"
          stroke-width="2" stroke-linecap="round" stroke-linejoin="round">
          <path d="M17 8h1a4 4 0 1 1 0 8h-1"/><path d="M3 8h14v9a4 4 0 0 1-4 4H7a4 4 0 0 1-4-4Z"/>
          <line x1="6" x2="6" y1="2" y2="4"/><line x1="10" x2="10" y1="2" y2="4"/><line x1="14" x2="14" y1="2" y2="4"/>
        </svg>
      </div>
      <h2 id="mm-title" data-i18n="maintenance.title">Sorry for the trouble, we are currently on a break.</h2>
      <p id="mm-body" data-i18n="maintenance.body">If you need to contact us or need any clarifications, please send us an email to</p>
      <a class="mm-email" href="mailto:${EMAIL}">${EMAIL}</a>
    </div>
  `;

  // Make the rest of the page inert while the modal is shown.
  Array.from(document.body.children).forEach((el) => {
    if (el.tagName !== "SCRIPT") el.setAttribute("inert", "");
  });
  document.body.appendChild(modal);
  document.body.classList.add("mm-open");

  const buttons = modal.querySelectorAll("[data-mm-lang]");

  function markActive(lang) {
    buttons.forEach((b) =>
      b.setAttribute("aria-pressed", String(b.dataset.mmLang === lang))
    );
  }

  function currentLang() {
    if (window.currentLanguage) return window.currentLanguage;
    if (typeof detectInitialLanguage === "function") return detectInitialLanguage();
    return "en";
  }

  buttons.forEach((btn) => {
    btn.addEventListener("click", () => {
      const lang = btn.dataset.mmLang;
      // window.applyLanguage may be wrapped by a page (e.g. project.html).
      if (typeof window.applyLanguage === "function") window.applyLanguage(lang);
      markActive(lang);
    });
  });

  markActive(currentLang());
  document.addEventListener("DOMContentLoaded", () => {
    markActive(currentLang());
    buttons[0].focus({ preventScroll: true });
  });
})();
