/*
 * js/copy-email.js
 * ------------------------------------------------------------------
 * Adds working "Copy email" behavior to any element with [data-copy-email].
 */

function fallbackCopy(text) {
  const textarea = document.createElement("textarea");
  textarea.value = text;
  textarea.setAttribute("readonly", "");
  textarea.style.position = "fixed";
  textarea.style.opacity = "0";
  document.body.appendChild(textarea);
  textarea.select();

  let ok = false;
  try {
    ok = document.execCommand("copy");
  } catch (err) {
    ok = false;
  }

  document.body.removeChild(textarea);
  return ok;
}

export function initCopyEmailButtons(email) {
  const buttons = document.querySelectorAll("[data-copy-email]");

  buttons.forEach((button) => {
    const label = button.querySelector(".copy-label") || button;
    const originalText = label.textContent;
    let timerId = null;

    button.addEventListener("click", async () => {
      let copied = false;

      if (navigator.clipboard && navigator.clipboard.writeText) {
        try {
          await navigator.clipboard.writeText(email);
          copied = true;
        } catch (err) {
          copied = fallbackCopy(email);
        }
      } else {
        copied = fallbackCopy(email);
      }

      label.textContent = copied ? "Copied!" : email;
      if (timerId) clearTimeout(timerId);
      timerId = setTimeout(() => {
        label.textContent = originalText;
      }, 1800);
    });
  });
}
