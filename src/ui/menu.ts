import { match } from "./search.ts";

interface Item {
  row: HTMLElement;
  control: HTMLElement;
  label: HTMLElement;
  hint: HTMLElement | null;
  keywords: string[];
}

const isMac = /Mac|iPhone|iPad/.test(navigator.userAgent);

function readItems(menu: HTMLElement): Item[] {
  return [...menu.querySelectorAll<HTMLElement>("[data-keywords]")].flatMap((row) => {
    const control = row.querySelector<HTMLElement>(".menu-item");
    const label = row.querySelector<HTMLElement>(".menu-label");
    if (!control || !label) return [];
    const hint = row.querySelector<HTMLElement>(".menu-hint");
    const keywords = (row.dataset.keywords ?? "").split("|").filter(Boolean);
    return [{ row, control, label, hint, keywords }];
  });
}

/**
 * The Ctrl K menu, which is also the phone's navigation. It is a filtered list
 * of real links and buttons, so opening one in a new tab works as usual.
 */
export function initMenu(): void {
  const menu = document.querySelector<HTMLDialogElement>("#menu");
  const input = menu?.querySelector<HTMLInputElement>("#menu-search");
  const status = menu?.querySelector<HTMLElement>("#menu-status");
  const empty = menu?.querySelector<HTMLElement>("#menu-empty");
  if (!menu || !input || !status || !empty) return;

  const items = readItems(menu);
  const visible = (): Item[] => items.filter((item) => !item.row.hidden);

  const filter = (): void => {
    const searching = input.value.trim() !== "";
    items.forEach(({ row, label, hint, keywords }) => {
      const found = match(input.value, { label: label.textContent ?? "", keywords });
      row.hidden = found === null;
      if (hint) hint.textContent = found?.keyword ?? hint.dataset.hint ?? "";
    });
    const n = visible().length;
    empty.hidden = n > 0;
    status.textContent = searching ? `${n} ${n === 1 ? "result" : "results"}` : "";
    menu.toggleAttribute("data-searching", searching);
  };

  const open = (): void => {
    if (menu.open) return;
    input.value = "";
    filter();
    menu.showModal();
    // On a phone the on-screen keyboard would cover the list, so there the
    // focus stays on Close, which has autofocus.
    if (window.matchMedia("(pointer: fine)").matches) input.focus();
  };

  const move = (step: 1 | -1): void => {
    const list = visible().map((item) => item.control);
    const at = list.findIndex((control) => control === document.activeElement);
    if (at <= 0 && step === -1) input.focus();
    else list[Math.min(at + step, list.length - 1)]?.focus();
  };

  document.querySelectorAll<HTMLButtonElement>("[data-open-menu]").forEach((button) => {
    button.hidden = false;
    button.addEventListener("click", open);
    const shortcut = button.querySelector("kbd");
    if (shortcut && isMac) shortcut.textContent = "⌘\u00a0K";
  });

  document.addEventListener("keydown", (event) => {
    const { key, metaKey, ctrlKey } = event;
    if (key.toLowerCase() !== "k" || !(isMac ? metaKey : ctrlKey)) return;
    event.preventDefault();
    if (menu.open) menu.close();
    else open();
  });

  input.addEventListener("input", filter);

  menu.addEventListener("keydown", (event) => {
    const { key } = event;
    if (key === "ArrowDown" || key === "ArrowUp") {
      event.preventDefault();
      move(key === "ArrowDown" ? 1 : -1);
    } else if (key === "Enter" && event.target === input && input.value.trim() !== "") {
      event.preventDefault();
      visible()[0]?.control.click();
    }
  });

  menu.addEventListener("click", ({ target }) => {
    if (!(target instanceof Element)) return;
    // The content fills the dialog, so a click on the dialog itself is on the backdrop.
    if (target === menu || target.closest("[data-close-menu], a.menu-item")) menu.close();
  });
}
