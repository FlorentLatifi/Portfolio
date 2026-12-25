import type { Headline } from "../data/types.ts";
import { esc } from "./html.ts";

export function renderHeadlines(headlines: Headline[]): string {
  return headlines
    .map(
      (h) => `
            <li class="headline">
              <p class="outlet" translate="no">${esc(h.outlet)}</p>
              <p class="headline-text"><a href="${esc(h.href)}" lang="sq" hreflang="sq">${esc(h.text)}</a></p>
              <p class="headline-english">${esc(h.english)}</p>
            </li>`,
    )
    .join("");
}
