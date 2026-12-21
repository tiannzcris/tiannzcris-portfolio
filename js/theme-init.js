/*
 * js/theme-init.js
 * ------------------------------------------------------------------
 * Tiny synchronous script loaded in <head> on every page.
 * Sets data-theme before the page paints so Dark Mode never flashes white.
 */
(function () {
  var STORAGE_KEY = "portfolio-theme";
  var theme = "light";

  try {
    var saved = localStorage.getItem(STORAGE_KEY);
    if (saved === "light" || saved === "dark") {
      theme = saved;
    } else if (
      window.matchMedia &&
      window.matchMedia("(prefers-color-scheme: dark)").matches
    ) {
      theme = "dark";
    }
  } catch (err) {
    theme = "light";
  }

  document.documentElement.dataset.theme = theme;
})();
