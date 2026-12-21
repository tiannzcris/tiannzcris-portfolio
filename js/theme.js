/*
 * js/theme.js
 * ------------------------------------------------------------------
 * Shared Light/Dark mode helper saved in localStorage.
 */

const STORAGE_KEY = "portfolio-theme";

export function getCurrentTheme() {
  return document.documentElement.dataset.theme === "dark" ? "dark" : "light";
}

export function applyTheme(theme) {
  const next = theme === "dark" ? "dark" : "light";
  document.documentElement.dataset.theme = next;

  try {
    localStorage.setItem(STORAGE_KEY, next);
  } catch (err) {
    // Ignore storage errors (e.g., restricted browsing mode)
  }

  window.dispatchEvent(
    new CustomEvent("portfolio:themechange", { detail: { theme: next } })
  );
  return next;
}

export function toggleTheme() {
  return applyTheme(getCurrentTheme() === "dark" ? "light" : "dark");
}
