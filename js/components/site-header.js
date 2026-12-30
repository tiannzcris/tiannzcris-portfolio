/*
 * js/components/site-header.js
 * ------------------------------------------------------------------
 * Shared navbar used across ALL pages (<site-header></site-header>).
 * Edit links here once and every page updates automatically.
 */

import { profile } from "/js/data/profile.js";
import { getCurrentTheme, toggleTheme } from "/js/theme.js";

class SiteHeader extends HTMLElement {
  connectedCallback() {
    this.innerHTML = `
      <a class="skip-link" href="#main-content">Skip to main content</a>
      <header class="site-header">
        <div class="container">
          <div class="site-header__inner">
            <a href="/" class="site-brand">${this.escapeText(profile.brand)}</a>
            <nav class="site-nav" aria-label="Primary navigation">
              <a href="/#projects" class="site-nav__link">Projects</a>
              <a href="/#about" class="site-nav__link">About</a>
              <a href="/#experience" class="site-nav__link">Experience</a>
              <a href="/#certificates" class="site-nav__link">Certificates</a>
              <a href="/#contact" class="site-nav__link">Contact</a>
              <button
                type="button"
                class="theme-toggle"
                data-theme-toggle
                aria-label="Switch to dark mode"
                aria-pressed="false"
                title="Toggle light/dark mode"
              >
                <svg class="icon-moon" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="1.8" stroke-linecap="round" stroke-linejoin="round" aria-hidden="true">
                  <path d="M21 12.79A9 9 0 1 1 11.21 3 7 7 0 0 0 21 12.79z"></path>
                </svg>
                <svg class="icon-sun" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="1.8" stroke-linecap="round" stroke-linejoin="round" aria-hidden="true">
                  <circle cx="12" cy="12" r="4"></circle>
                  <path d="M12 2v2M12 20v2M4.93 4.93l1.41 1.41M17.66 17.66l1.41 1.41M2 12h2M20 12h2M4.93 19.07l1.41-1.41M17.66 6.34l1.41-1.41"></path>
                </svg>
              </button>
            </nav>
          </div>
        </div>
      </header>
    `;

    this.toggleButton = this.querySelector("[data-theme-toggle]");
    this.syncToggleState(getCurrentTheme());

    this.toggleButton.addEventListener("click", () => {
      toggleTheme();
    });

    this.onThemeChange = (event) => {
      this.syncToggleState(event.detail.theme);
    };
    window.addEventListener("portfolio:themechange", this.onThemeChange);
  }

  disconnectedCallback() {
    if (this.onThemeChange) {
      window.removeEventListener("portfolio:themechange", this.onThemeChange);
    }
  }

  syncToggleState(theme) {
    if (!this.toggleButton) return;
    const isDark = theme === "dark";
    this.toggleButton.setAttribute("aria-pressed", String(isDark));
    this.toggleButton.setAttribute(
      "aria-label",
      isDark ? "Switch to light mode" : "Switch to dark mode"
    );
  }

  escapeText(value) {
    const div = document.createElement("div");
    div.textContent = value;
    return div.innerHTML;
  }
}

if (!customElements.get("site-header")) {
  customElements.define("site-header", SiteHeader);
}
