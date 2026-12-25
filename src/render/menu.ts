import type { Link, Project } from "../data/types.ts";
import { esc } from "./html.ts";

interface MenuLink extends Link {
  hint?: string;
  keywords?: string[];
}

function renderLink({ label, href, hint = "", keywords = [] }: MenuLink): string {
  return `<li data-keywords="${esc(keywords.join("|"))}"><a class="menu-item" href="${esc(href)}"><span class="menu-label">${esc(label)}</span> <span class="menu-hint" data-hint="${esc(hint)}">${esc(hint)}</span></a></li>`;
}

/** The entries of the Ctrl K menu. Projects can also be found by technology. */
export function renderMenu(projects: Project[], contact: Link[]): string {
  const sections: MenuLink[] = [
    ...projects.map((p) => ({
      label: p.name,
      href: `#${p.slug}`,
      hint: p.what,
      keywords: p.builtWith,
    })),
    {
      label: "About me",
      href: "#about",
      hint: "Education, internship, languages",
      keywords: ["Experience", "Education", "Skills"],
    },
  ];
  const outside: MenuLink[] = projects.flatMap((p) =>
    p.links
      .filter((link) => !link.href.includes("github.com/"))
      .map((link) => ({ ...link, hint: p.name })),
  );
  return [...sections, ...contact, ...outside].map(renderLink).join("\n            ");
}
