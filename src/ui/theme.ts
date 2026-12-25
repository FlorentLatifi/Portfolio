type Theme = "light" | "dark";

const root = document.documentElement;
const systemDark = window.matchMedia("(prefers-color-scheme: dark)");

const system = (): Theme => (systemDark.matches ? "dark" : "light");

const isTheme = (value: string | null | undefined): value is Theme =>
  value === "light" || value === "dark";

const current = (): Theme => (isTheme(root.dataset.theme) ? root.dataset.theme : system());

/** The browser's own bars take the page colour, whichever theme is on. */
function syncBrowserColor(): void {
  const color = getComputedStyle(document.body).backgroundColor;
  document.querySelectorAll<HTMLMetaElement>('meta[name="theme-color"]').forEach((meta) => {
    meta.content = color;
  });
}

/**
 * The button stores a choice only while it differs from the system setting, so
 * going back to the system's theme also goes back to following it. The inline
 * script in index.html applies a stored choice before the first paint.
 */
export function initTheme(): void {
  const buttons = document.querySelectorAll<HTMLButtonElement>("[data-theme-switch]");

  const syncButtons = (): void => {
    const label = `Switch to ${current() === "dark" ? "light" : "dark"} theme`;
    buttons.forEach((button) => {
      const text = button.querySelector(".menu-label");
      if (text) text.textContent = label;
      else button.setAttribute("aria-label", label);
      button.hidden = false;
    });
  };

  const sync = (): void => {
    syncButtons();
    syncBrowserColor();
  };

  const choose = (theme: Theme): void => {
    const followsSystem = theme === system();
    if (followsSystem) delete root.dataset.theme;
    else root.dataset.theme = theme;
    try {
      if (followsSystem) localStorage.removeItem("theme");
      else localStorage.setItem("theme", theme);
    } catch {
      // Storage blocked: the choice lasts until the page is closed.
    }
    sync();
  };

  syncButtons();
  // The page already names a colour for each system theme. Reading the real one
  // makes the browser lay out the page early, so do it only for a stored choice.
  if (root.dataset.theme) syncBrowserColor();
  systemDark.addEventListener("change", sync);
  // A choice made in another tab of this site.
  window.addEventListener("storage", ({ key, newValue }) => {
    if (key !== "theme") return;
    if (isTheme(newValue)) root.dataset.theme = newValue;
    else delete root.dataset.theme;
    sync();
  });
  buttons.forEach((button) =>
    button.addEventListener("click", () => choose(current() === "dark" ? "light" : "dark")),
  );
}
