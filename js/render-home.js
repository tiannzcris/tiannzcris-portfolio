/*
 * js/render-home.js
 * ------------------------------------------------------------------
 * Loads data from /js/data/* and renders the sections on index.html.
 * Uses safe DOM creation (textContent) so content updates stay clean.
 */

import "/js/components/site-header.js";
import "/js/components/site-footer.js";
import { profile } from "/js/data/profile.js";
import { skillGroups, marqueeTech } from "/js/data/skills.js";
import { projects } from "/js/data/projects.js";
import { experiences } from "/js/data/experience.js";
import { certificates } from "/js/data/certificates.js";
import { createProjectCard } from "/js/components/project-card.js";
import { initCopyEmailButtons } from "/js/copy-email.js";

function setText(id, value) {
  const el = document.getElementById(id);
  if (el) el.textContent = value;
}

function createSvgIcon(paths, className, viewBox = "0 0 24 24") {
  const ns = "http://www.w3.org/2000/svg";
  const svg = document.createElementNS(ns, "svg");
  svg.setAttribute("viewBox", viewBox);
  svg.setAttribute("fill", "none");
  svg.setAttribute("stroke", "currentColor");
  svg.setAttribute("stroke-width", "1.8");
  svg.setAttribute("stroke-linecap", "round");
  svg.setAttribute("stroke-linejoin", "round");
  svg.setAttribute("aria-hidden", "true");
  if (className) svg.setAttribute("class", className);

  paths.forEach(([tag, attrs]) => {
    const el = document.createElementNS(ns, tag);
    Object.entries(attrs).forEach(([k, v]) => el.setAttribute(k, v));
    svg.appendChild(el);
  });

  return svg;
}

function renderProfile() {
  setText("hero-status-text", profile.status);
  setText("hero-headline", profile.headline);
  setText("hero-subtext", profile.subtext);
  setText("about-heading", profile.aboutHeading);
  setText("about-portrait-caption", profile.photoCaption);
  setText("contact-heading", profile.contactHeading);
  setText("contact-subtext", profile.contactSubtext);

  const portraitImg = document.getElementById("about-portrait-img");
  if (portraitImg && profile.photo) {
    portraitImg.src = profile.photo;
    portraitImg.alt = profile.photoAlt || profile.name;
  }

  const aboutBody = document.getElementById("about-body");
  if (aboutBody) {
    const paragraphs = profile.aboutParagraphs.map((text) => {
      const p = document.createElement("p");
      p.textContent = text;
      return p;
    });
    aboutBody.replaceChildren(...paragraphs);
  }

  const emailLink = document.getElementById("contact-email-link");
  if (emailLink) {
    emailLink.textContent = profile.email;
    emailLink.href = `mailto:${profile.email}`;
  }

  const mailAppLink = document.getElementById("contact-mailto-btn");
  if (mailAppLink) {
    mailAppLink.href = `mailto:${profile.email}`;
  }

  const socialContainer = document.getElementById("contact-socials");
  if (socialContainer) {
    const links = profile.socials.map((social) => {
      const a = document.createElement("a");
      a.href = social.url;
      a.target = "_blank";
      a.rel = "noopener noreferrer";
      a.textContent = `${social.label} ↗`;
      return a;
    });
    socialContainer.replaceChildren(...links);
  }
}

function renderTechMarquee() {
  const container = document.getElementById("tech-marquee");
  if (!container || !marqueeTech.length) return;

  const track = document.createElement("div");
  track.className = "marquee__track";

  function buildGroup(isDuplicate) {
    const group = document.createElement("div");
    group.className = "marquee__group";
    if (isDuplicate) {
      group.setAttribute("aria-hidden", "true");
    }

    marqueeTech.forEach((tech) => {
      const item = document.createElement("div");
      item.className = "marquee-item";

      const img = document.createElement("img");
      img.className = "marquee-item__icon";
      img.src = tech.icon;
      img.alt = "";
      img.width = 18;
      img.height = 18;
      img.loading = "lazy";
      img.decoding = "async";
      img.addEventListener("error", () => img.remove(), { once: true });

      const label = document.createElement("span");
      label.textContent = tech.name;

      item.append(img, label);
      group.appendChild(item);
    });

    return group;
  }

  track.append(buildGroup(false), buildGroup(true));
  container.replaceChildren(track);
}

const MAX_FEATURED_PROJECTS = 4;

function renderProjects() {
  const grid = document.getElementById("projects-list");
  if (!grid) return;

  // Show up to 4 featured projects on the homepage (everything lives on /projects)
  const featured = projects
    .filter((project) => project.featured !== false)
    .slice(0, MAX_FEATURED_PROJECTS);
  grid.replaceChildren(...featured.map(createProjectCard));
}

function renderSkills() {
  const container = document.getElementById("skills-list");
  if (!container) return;

  const groups = skillGroups.map((entry) => {
    const block = document.createElement("div");
    block.className = "skill-group";

    const heading = document.createElement("h4");
    heading.className = "skill-group__title";
    heading.textContent = entry.group;

    const items = document.createElement("p");
    items.className = "skill-group__items";
    items.textContent = entry.items.join(" · ");

    block.append(heading, items);
    return block;
  });

  container.replaceChildren(...groups);
}

function renderExperience() {
  const container = document.getElementById("experience-list");
  if (!container || !experiences.length) return;

  const items = experiences.map((item) => {
    const li = document.createElement("div");
    li.className = item.current
      ? "experience-item experience-item--current"
      : "experience-item";

    const top = document.createElement("div");
    top.className = "experience-item__top";

    const heading = document.createElement("div");
    heading.className = "experience-item__heading";

    const role = document.createElement("span");
    role.className = "experience-item__role";
    role.textContent = item.role;

    const org = document.createElement("span");
    org.className = "experience-item__org";
    org.textContent = `at ${item.organization}`;

    heading.append(role, org);

    if (item.current) {
      const nowPill = document.createElement("span");
      nowPill.className = "pill pill--now";
      nowPill.textContent = "Now";
      heading.appendChild(nowPill);
    }

    top.appendChild(heading);

    if (item.link) {
      const extLink = document.createElement("a");
      extLink.className = "experience-item__link";
      extLink.href = item.link;
      extLink.target = "_blank";
      extLink.rel = "noopener noreferrer";
      extLink.setAttribute("aria-label", `Visit ${item.organization}`);
      extLink.title = "Visit site";
      extLink.appendChild(
        createSvgIcon([
          ["path", { d: "M15 3h6v6" }],
          ["path", { d: "M10 14 21 3" }],
          ["path", { d: "M18 13v6a2 2 0 0 1-2 2H5a2 2 0 0 1-2-2V8a2 2 0 0 1 2-2h6" }]
        ])
      );
      top.appendChild(extLink);
    }

    const meta = document.createElement("p");
    meta.className = "experience-item__meta";
    meta.textContent = item.type ? `${item.period} · ${item.type}` : item.period;

    li.append(top, meta);

    if (item.summary) {
      const summary = document.createElement("p");
      summary.className = "experience-item__summary";
      summary.textContent = item.summary;
      li.appendChild(summary);
    }

    return li;
  });

  container.replaceChildren(...items);
}

function renderCertificates() {
  const container = document.getElementById("certificates-list");
  const modal = document.getElementById("cert-modal");
  const modalTitle = document.getElementById("cert-modal-title");
  const modalImg = document.getElementById("cert-modal-img");
  const modalMeta = document.getElementById("cert-modal-meta");
  const modalDetails = document.getElementById("cert-modal-details");
  const closeBtn = document.getElementById("cert-modal-close");

  if (!container || !certificates.length) return;

  function openCertificate(cert) {
    if (!modal || !modalImg) return;
    if (modalTitle) modalTitle.textContent = cert.title;
    modalImg.src = cert.image;
    modalImg.alt = `${cert.title} — ${cert.issuer}`;
    if (modalMeta) {
      modalMeta.textContent = `${cert.type} · ${cert.date} · ${cert.issuer}`;
    }
    if (modalDetails) {
      modalDetails.textContent = cert.details;
    }
    if (typeof modal.showModal === "function") {
      modal.showModal();
    } else {
      window.open(cert.image, "_blank", "noopener,noreferrer");
    }
  }

  const buttons = certificates.map((cert) => {
    const btn = document.createElement("button");
    btn.type = "button";
    btn.className = "cert-pill";
    btn.setAttribute("aria-label", `View certificate: ${cert.title} (${cert.year})`);

    const awardIcon = createSvgIcon(
      [
        ["circle", { cx: "12", cy: "8", r: "5" }],
        ["path", { d: "M8.5 12.8 7 22l5-2.5L17 22l-1.5-9.2" }]
      ],
      "cert-pill__icon"
    );

    const title = document.createElement("span");
    title.className = "cert-pill__title";
    title.textContent = cert.title;

    const year = document.createElement("span");
    year.className = "cert-pill__year";
    year.textContent = cert.year;

    const openIcon = createSvgIcon(
      [
        ["path", { d: "M15 3h6v6" }],
        ["path", { d: "M10 14 21 3" }],
        ["path", { d: "M18 13v6a2 2 0 0 1-2 2H5a2 2 0 0 1-2-2V8a2 2 0 0 1 2-2h6" }]
      ],
      "cert-pill__open"
    );

    btn.append(awardIcon, title, year, openIcon);
    btn.addEventListener("click", () => openCertificate(cert));
    return btn;
  });

  container.replaceChildren(...buttons);

  if (modal && closeBtn) {
    closeBtn.addEventListener("click", () => modal.close());
    modal.addEventListener("click", (event) => {
      if (event.target === modal) {
        modal.close();
      }
    });
  }
}

renderProfile();
renderTechMarquee();
renderProjects();
renderSkills();
renderExperience();
renderCertificates();
initCopyEmailButtons(profile.email);
