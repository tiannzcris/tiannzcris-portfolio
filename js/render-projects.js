/*
 * js/render-projects.js
 * ------------------------------------------------------------------
 * Renders the full project archive on /projects (projects/index.html)
 * with automatic category filter pills pulled from /js/data/projects.js.
 */

import "/js/components/site-header.js";
import "/js/components/site-footer.js";
import { projects } from "/js/data/projects.js";
import { createProjectCard } from "/js/components/project-card.js";

const filtersContainer = document.getElementById("project-filters");
const countEl = document.getElementById("archive-count");
const gridEl = document.getElementById("all-projects-grid");

const categories = [
  "All",
  ...Array.from(
    new Set(projects.map((p) => p.tag).filter(Boolean))
  )
];

let activeCategory = "All";

function updateArchive() {
  const filtered =
    activeCategory === "All"
      ? projects
      : projects.filter((p) => p.tag === activeCategory);

  if (countEl) {
    const noun = filtered.length === 1 ? "project" : "projects";
    countEl.textContent = `Showing ${filtered.length} of ${projects.length} ${noun}`;
  }

  if (gridEl) {
    gridEl.replaceChildren(...filtered.map(createProjectCard));
  }

  if (filtersContainer) {
    filtersContainer.querySelectorAll(".filter-pill").forEach((btn) => {
      btn.setAttribute(
        "aria-pressed",
        String(btn.dataset.category === activeCategory)
      );
    });
  }
}

if (filtersContainer && categories.length > 1) {
  const pills = categories.map((cat) => {
    const btn = document.createElement("button");
    btn.type = "button";
    btn.className = "filter-pill";
    btn.dataset.category = cat;
    btn.textContent = cat;
    btn.setAttribute("aria-pressed", String(cat === activeCategory));
    btn.addEventListener("click", () => {
      activeCategory = cat;
      updateArchive();
    });
    return btn;
  });
  filtersContainer.replaceChildren(...pills);
}

updateArchive();
