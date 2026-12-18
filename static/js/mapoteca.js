// 1. Árbol de categorías desplegable (clic y teclado)
const branchItems = document.querySelectorAll(".mapoteca-nav li:has(> ul)");

const toggleBranch = (item) => {
  const subList = item.querySelector(":scope > ul");
  const label = item.querySelector(":scope > .nav-label");
  if (!subList) return;

  const isShown = subList.classList.toggle("shown");
  if (label) {
    label.setAttribute("aria-expanded", String(isShown));
  }
};

branchItems.forEach((item) => {
  const label = item.querySelector(":scope > .nav-label");
  if (!label) return;

  label.addEventListener("click", (e) => {
    e.stopPropagation();
    toggleBranch(item);
  });

  label.addEventListener("keydown", (e) => {
    if (e.key === "Enter" || e.key === " ") {
      e.preventDefault();
      e.stopPropagation();
      toggleBranch(item);
    }
  });
});

// 2. Contraer / expandir menú lateral completo (escritorio y móvil)
const mapotecaLayout = document.querySelector("main:has(.mapoteca-main)");
const collapseBtn = document.querySelector(".mapoteca-nav .nav-collapse-btn");

if (mapotecaLayout && collapseBtn) {
  const STORAGE_KEY = "mapoteca-nav-collapsed";
  const isDesktop = () => window.matchMedia("(min-width: 860px)").matches;

  const setCollapsed = (collapsed, persist = false) => {
    mapotecaLayout.classList.toggle("is-nav-collapsed", collapsed);
    collapseBtn.setAttribute("aria-expanded", String(!collapsed));
    collapseBtn.title = collapsed ? "Expandir menú lateral" : "Contraer menú lateral";

    if (persist && isDesktop()) {
      try {
        sessionStorage.setItem(STORAGE_KEY, collapsed ? "1" : "0");
      } catch {}
    }
  };

  // Restaurar preferencia en escritorio
  if (isDesktop()) {
    try {
      if (sessionStorage.getItem(STORAGE_KEY) === "1") {
        setCollapsed(true, false);
      }
    } catch {}
  }

  collapseBtn.addEventListener("click", () => {
    const nextState = !mapotecaLayout.classList.contains("is-nav-collapsed");
    setCollapsed(nextState, true);
  });
}
