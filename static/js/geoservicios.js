const copyTextToClipboard = async (text) => {
  if (navigator.clipboard && window.isSecureContext) {
    await navigator.clipboard.writeText(text);
    return;
  }
  const textarea = document.createElement("textarea");
  textarea.value = text;
  textarea.style.position = "fixed";
  textarea.style.opacity = "0";
  document.body.appendChild(textarea);
  textarea.select();
  document.execCommand("copy");
  textarea.remove();
};

// Toast de confirmación
const toast = document.querySelector(".geo-toast");
let toastTimer = null;

const showToast = (message) => {
  if (!toast) return;
  toast.textContent = message;
  toast.hidden = false;
  toast.classList.add("is-visible");

  clearTimeout(toastTimer);
  toastTimer = setTimeout(() => {
    toast.classList.remove("is-visible");
    toastTimer = setTimeout(() => {
      toast.hidden = true;
    }, 250);
  }, 2400);
};

// Botones de copiar
const copyButtons = document.querySelectorAll(".copy-btn");

copyButtons.forEach((button) => {
  let resetTimer = null;

  button.addEventListener("click", async () => {
    const url =
      button.dataset.url ||
      button.closest(".link-box")?.querySelector(".link-input")?.getAttribute("href");
    if (!url) return;

    try {
      await copyTextToClipboard(url);
      const label = button.querySelector(".copy-label");
      button.classList.add("is-copied");
      if (label) label.textContent = "Copiado";

      const desc = button.dataset.label || "URL";
      showToast(`${desc} copiada al portapapeles`);

      clearTimeout(resetTimer);
      resetTimer = setTimeout(() => {
        button.classList.remove("is-copied");
        if (label) label.textContent = "Copiar";
      }, 1800);
    } catch {
      showToast("No se pudo copiar automáticamente. Copiá la URL manualmente.");
    }
  });
});
