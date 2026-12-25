/** Marks the section being read in the navigation. */
export function initNav(): void {
  const links = new Map<string, HTMLAnchorElement>();
  document.querySelectorAll<HTMLAnchorElement>(".nav a[href^='#']").forEach((link) => {
    links.set(link.hash.slice(1), link);
  });

  // A thin line a third of the way down the window: whichever section crosses it is current.
  const observer = new IntersectionObserver(
    (entries) =>
      entries.forEach(({ target, isIntersecting }) => {
        const link = links.get(target.id);
        if (isIntersecting) link?.setAttribute("aria-current", "true");
        else link?.removeAttribute("aria-current");
      }),
    { rootMargin: "-33% 0px -66% 0px" },
  );

  links.forEach((_link, id) => {
    const section = document.getElementById(id);
    if (section) observer.observe(section);
  });
}
