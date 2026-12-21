/*
 * js/components/site-footer.js
 * ------------------------------------------------------------------
 * Shared footer used across ALL pages (<site-footer></site-footer>).
 * Pulls name, socials, and note directly from /js/data/profile.js.
 */

import { profile } from "/js/data/profile.js";

class SiteFooter extends HTMLElement {
  connectedCallback() {
    const year = new Date().getFullYear();

    const footer = document.createElement("footer");
    footer.className = "site-footer";

    const container = document.createElement("div");
    container.className = "container";

    const inner = document.createElement("div");
    inner.className = "site-footer__inner";

    const copyright = document.createElement("p");
    copyright.textContent = `© ${year} ${profile.name}`;

    const links = document.createElement("div");
    links.className = "site-footer__links";

    profile.socials.forEach((social) => {
      const a = document.createElement("a");
      a.href = social.url;
      a.target = "_blank";
      a.rel = "noopener noreferrer";
      a.textContent = social.label;
      links.appendChild(a);
    });

    const note = document.createElement("p");
    note.className = "site-footer__note";
    note.textContent = profile.footerNote;

    inner.append(copyright, links, note);
    container.appendChild(inner);
    footer.appendChild(container);
    this.replaceChildren(footer);
  }
}

if (!customElements.get("site-footer")) {
  customElements.define("site-footer", SiteFooter);
}
