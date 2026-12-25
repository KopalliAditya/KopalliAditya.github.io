// ---------- Night mode ----------
// Follows the phone's dark setting until the guest picks one with the moon button, then remembers their pick.
// Loaded in the <head>, so the page never flashes the wrong colours.
(() => {
  const root = document.documentElement;
  const dark = matchMedia("(prefers-color-scheme: dark)");
  const saved = () => localStorage.getItem("theme");
  const apply = (theme) => {
    root.dataset.theme = theme;
    document.querySelector('meta[name="theme-color"]').content = theme === "dark" ? "#211c2b" : "#f4ede1";
    const button = document.querySelector("[data-night]");
    if (button) button.setAttribute("aria-pressed", theme === "dark");
  };
  apply(saved() || (dark.matches ? "dark" : "light"));
  dark.addEventListener("change", (e) => { if (!saved()) apply(e.matches ? "dark" : "light"); });
  document.addEventListener("DOMContentLoaded", () => {
    const button = document.querySelector("[data-night]");
    apply(root.dataset.theme);
    button.addEventListener("click", () => {
      const next = root.dataset.theme === "dark" ? "light" : "dark";
      localStorage.setItem("theme", next);
      apply(next);
    });
  });
})();
