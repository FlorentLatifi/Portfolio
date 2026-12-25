import type { Project } from "../data/types.ts";
import { esc, sentenceList } from "./html.ts";

/** The last line of each project: what it is made of, and where to open it. */
export function renderProjectEnd(project: Project): string {
  const links = project.links
    .map(
      (link, i) =>
        `<a class="button${project.main && i === 0 ? " button--main" : ""}" href="${esc(link.href)}">${esc(link.label)}</a>`,
    )
    .join("");
  return `
        <div class="project-end">
          <p>Built with ${esc(sentenceList(project.builtWith))}.</p>
          <p class="buttons">${links}</p>
        </div>`;
}
