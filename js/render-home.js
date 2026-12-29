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
import { initCopyEmailButtons } from "/js/copy-email.js";

function setText(id, value) {
  const el = document.getElementById(id);
  if (el) el.textContent = value;
}

function renderProfile() {
  setText("hero-status-text", profile.status);
  setText("hero-headline", profile.headline);
  setText("hero-subtext", profile.subtext);
  setText("about-heading", profile.aboutHeading);
  setText("contact-heading", profile.contactHeading);
  setText("contact-subtext", profile.contactSubtext);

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

function renderProjects() {
  const list = document.getElementById("projects-list");
  if (!list) return;

  const rows = projects.map((project) => {
    const article = document.createElement("article");
    article.className = "project-row";

    // Thumbnail link -> case study page
    const mediaLink = document.createElement("a");
    mediaLink.className = "project-row__media";
    mediaLink.href = project.caseStudyUrl;

    const img = document.createElement("img");
    img.src = project.image;
    img.alt = project.imageAlt;
    img.loading = "lazy";
    img.decoding = "async";
    mediaLink.appendChild(img);

    // Content column
    const content = document.createElement("div");

    const meta = document.createElement("div");
    meta.className = "project-row__meta";
    const year = document.createElement("span");
    year.textContent = project.year;
    const dot = document.createElement("span");
    dot.setAttribute("aria-hidden", "true");
    dot.textContent = "·";
    const category = document.createElement("span");
    category.textContent = project.category;
    meta.append(year, dot, category);

    const title = document.createElement("h3");
    title.className = "project-row__title";
    const titleLink = document.createElement("a");
    titleLink.href = project.caseStudyUrl;
    titleLink.textContent = project.title;
    title.appendChild(titleLink);

    const summary = document.createElement("p");
    summary.className = "project-row__summary";
    summary.textContent = project.summary;

    const stackList = document.createElement("ul");
    stackList.className = "project-row__stack";
    stackList.setAttribute("aria-label", `${project.title} technologies`);
    project.stack.forEach((item) => {
      const li = document.createElement("li");
      li.className = "tag";
      li.textContent = item;
      stackList.appendChild(li);
    });

    const links = document.createElement("div");
    links.className = "project-row__links";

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

    if (project.repoUrl) {
      const repoLink = document.createElement("a");
      repoLink.className = "text-link text-link--muted";
      repoLink.href = project.repoUrl;
      repoLink.target = "_blank";
      repoLink.rel = "noopener noreferrer";
      repoLink.textContent = "GitHub ↗";
      links.appendChild(repoLink);
    }

    content.append(meta, title, summary, stackList, links);
    article.append(mediaLink, content);
    return article;
  });

  list.replaceChildren(...rows);
}

function renderSkills() {
  const container = document.getElementById("skills-list");
  if (!container) return;

  const groups = skillGroups.map((entry) => {
    const block = document.createElement("div");
    block.className = "skill-group";

    const heading = document.createElement("h3");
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

renderProfile();
renderTechMarquee();
renderProjects();
renderSkills();
initCopyEmailButtons(profile.email);
