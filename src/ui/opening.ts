/**
 * While the page opens, only the first screen is laid out (`.opening` in
 * style.css). The other sections follow here one by one, so a slow phone can
 * answer a tap in between. Afterwards every section has its real height, which
 * links to a section depend on.
 */
export function finishOpening(): void {
  const root = document.documentElement;
  const waiting = [...document.querySelectorAll<HTMLElement>("main > section + section")];

  const finish = (): void => {
    waiting.length = 0;
    root.classList.remove("opening");
  };

  const next = (): void => {
    const section = waiting.shift();
    if (!section) return finish();
    section.classList.add("is-laid-out");
    // The next one waits until this one is on the page.
    requestAnimationFrame(() => setTimeout(next));
  };

  // Someone who already follows a link needs all the heights at once.
  document.addEventListener("click", finish, { capture: true, once: true });
  document.addEventListener("keydown", finish, { capture: true, once: true });
  requestAnimationFrame(() => setTimeout(next));
}
