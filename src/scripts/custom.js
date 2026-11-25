function initializeClaier() {
  document.querySelectorAll("[data-print-resume]").forEach((button) => {
    if (button.dataset.ready) return;
    button.dataset.ready = "true";
    button.addEventListener("click", () => window.print());
  });
  document.querySelectorAll("[data-filter]").forEach((button) => {
    if (button.dataset.ready) return;
    button.dataset.ready = "true";
    button.addEventListener("click", () => {
      const selected = button.dataset.filter;
      document
        .querySelectorAll("[data-filter]")
        .forEach((item) =>
          item.setAttribute("aria-pressed", String(item === button)),
        );
      document
        .querySelectorAll(".claier-project[data-category]")
        .forEach((card) => {
          card.hidden =
            selected !== "全部" && card.dataset.category !== selected;
        });
    });
  });
}
if (document.readyState === "loading")
  document.addEventListener("DOMContentLoaded", initializeClaier, {
    once: true,
  });
else initializeClaier();
document.addEventListener("astro:page-load", initializeClaier);
