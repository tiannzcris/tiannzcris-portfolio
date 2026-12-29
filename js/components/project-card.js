/*
 * js/components/project-card.js
 * ------------------------------------------------------------------
 * Shared project card builder used on BOTH index.html and /projects.
 * Edit card structure here once and both pages stay in sync.
 */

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

export function createProjectCard(project) {
  const card = document.createElement("article");
  card.className = "project-card";

  // Top preview screenshot (uncropped gallery frame)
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
}
