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
import { certificates } from "/js/data/certificates.js";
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

function createGithubIcon() {
  const ns = "http://www.w3.org/2000/svg";
  const svg = document.createElementNS(ns, "svg");
  svg.setAttribute("viewBox", "0 0 24 24");
  svg.setAttribute("fill", "currentColor");
  svg.setAttribute("aria-hidden", "true");

  const path = document.createElementNS(ns, "path");
  path.setAttribute(
    "d",
    "M12 2C6.48 2 2 6.58 2 12.23c0 4.52 2.87 8.35 6.84 9.7.5.1.68-.22.68-.49 0-.24-.01-.88-.01-1.73-2.78.62-3.37-1.37-3.37-1.37-.45-1.18-1.11-1.5-1.11-1.5-.91-.64.07-.62.07-.62 1 .07 1.53 1.05 1.53 1.05.9 1.56 2.35 1.11 2.92.85.09-.66.35-1.11.63-1.37-2.22-.26-4.55-1.14-4.55-5.08 0-1.12.39-2.04 1.03-2.76-.1-.26-.45-1.3.1-2.71 0 0 .84-.27 2.75 1.05A9.3 9.3 0 0 1 12 6.82c.85 0 1.7.12 2.5.35 1.91-1.32 2.75-1.05 2.75-1.05.55 1.41.2 2.45.1 2.71.64.72 1.03 1.64 1.03 2.76 0 3.95-2.34 4.82-4.57 5.07.36.32.68.94.68 1.9 0 1.37-.01 2.48-.01 2.82 0 .27.18.6.69.49A10.22 10.22 0 0 0 22 12.23C22 6.58 17.52 2 12 2Z"
  );
  svg.appendChild(path);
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

function renderProjects() {
  const grid = document.getElementById("projects-list");
  if (!grid) return;

  const cards = projects.map((project) => {
    const card = document.createElement("article");
    card.className = "project-card";

    // Top preview screenshot
    const mediaLink = document.createElement("a");
    mediaLink.className = "project-card__media";
    mediaLink.href = project.caseStudyUrl;

    const img = document.createElement("img");
    img.src = project.image;
    img.alt = project.imageAlt;
    img.loading = "lazy";
    img.decoding = "async";
    mediaLink.appendChild(img);

    // Card body
    const body = document.createElement("div");
    body.className = "project-card__body";

    // Header row: monogram badge + title | Live pill + optional GitHub icon + category pill
    const header = document.createElement("div");
    header.className = "project-card__header";

    const identity = document.createElement("div");
    identity.className = "project-card__identity";

    const badge = document.createElement("span");
    badge.className = "project-badge";
    badge.setAttribute("aria-hidden", "true");
    badge.textContent = project.badge || project.title.charAt(0).toUpperCase();

    const title = document.createElement("h3");
    title.className = "project-card__title";
    const titleLink = document.createElement("a");
    titleLink.href = project.caseStudyUrl;
    titleLink.textContent = project.title;
    title.appendChild(titleLink);

    identity.append(badge, title);

    const pills = document.createElement("div");
    pills.className = "project-pills";

    if (project.status) {
      const statusPill = document.createElement("span");
      statusPill.className = "pill pill--live";
      statusPill.textContent = project.status;
      pills.appendChild(statusPill);
    }

    if (project.repoUrl) {
      const ghLink = document.createElement("a");
      ghLink.className = "icon-pill";
      ghLink.href = project.repoUrl;
      ghLink.target = "_blank";
      ghLink.rel = "noopener noreferrer";
      ghLink.setAttribute("aria-label", `${project.title} GitHub`);
      ghLink.title = "View on GitHub";
      ghLink.appendChild(createGithubIcon());
      pills.appendChild(ghLink);
    }

    if (project.tag) {
      const tagPill = document.createElement("span");
      tagPill.className = "pill pill--subtle";
      tagPill.textContent = project.tag;
      pills.appendChild(tagPill);
    }

    header.append(identity, pills);

    // Summary
    const summary = document.createElement("p");
    summary.className = "project-card__summary";
    summary.textContent = project.summary;

    // Stack tags
    const stackList = document.createElement("ul");
    stackList.className = "project-card__stack";
    stackList.setAttribute("aria-label", `${project.title} technologies`);
    project.stack.forEach((item) => {
      const li = document.createElement("li");
      li.className = "tag";
      li.textContent = item;
      stackList.appendChild(li);
    });

    // Bottom links
    const links = document.createElement("div");
    links.className = "project-card__links";

    const caseLink = document.createElement("a");
    caseLink.className = "text-link";
    caseLink.href = project.caseStudyUrl;
    caseLink.textContent = "Read case study →";
    links.appendChild(caseLink);

    if (project.liveUrl) {
      const liveLink = document.createElement("a");
      liveLink.className = "text-link text-link--muted";
      liveLink.href = project.liveUrl;
      liveLink.target = "_blank";
      liveLink.rel = "noopener noreferrer";
      liveLink.textContent = "Live site ↗";
      links.appendChild(liveLink);
    }

    body.append(header, summary, stackList, links);
    card.append(mediaLink, body);
    return card;
  });

  grid.replaceChildren(...cards);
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
renderCertificates();
initCopyEmailButtons(profile.email);
