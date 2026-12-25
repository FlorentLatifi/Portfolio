const RESET_AFTER = 2000;

/** Copy buttons stay hidden until we know the clipboard is usable. */
export function initCopy(): void {
  if (!navigator.clipboard) return;
  document.querySelectorAll<HTMLButtonElement>("button[data-copy]").forEach((button) => {
    const text = button.querySelector<HTMLElement>(".menu-label") ?? button;
    const label = text.textContent ?? "";
    // An open menu hides the rest of the page from screen readers, so it has its own status line.
    const status = (button.closest("dialog") ?? document.querySelector("main"))?.querySelector("[role=status]");
    let reset: number | undefined;

    const say = (message: string): void => {
      text.textContent = message;
      if (status) status.textContent = message;
      window.clearTimeout(reset);
      reset = window.setTimeout(() => {
        text.textContent = label;
        if (status) status.textContent = "";
      }, RESET_AFTER);
    };

    button.hidden = false;
    button.addEventListener("click", async () => {
      try {
        await navigator.clipboard.writeText(button.dataset.copy ?? "");
        say("Copied");
      } catch {
        say("Couldn’t copy");
      }
    });
  });
}
