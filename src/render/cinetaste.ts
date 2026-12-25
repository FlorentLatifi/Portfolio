import type { Pick, Recommender } from "../data/types.ts";
import { esc, percent } from "./html.ts";

export function renderPicks(picks: Pick[]): string {
  return picks
    .map(
      (pick) => `
          <li class="pick">
            <img src="${esc(pick.image)}-480.webp" width="480" height="270" alt="" loading="lazy" decoding="async" />
            <p class="pick-film">${esc(pick.film)}</p>
            <p class="subtitle">${pick.reason.map(esc).join("<br />")}</p>
          </li>`,
    )
    .join("");
}

interface Panel {
  title: string;
  value: (recommender: Recommender) => number;
}

const panels: Panel[] = [
  { title: "Users who got a hidden favourite back", value: (r) => r.hitRate },
  { title: "Share of the catalog ever recommended", value: (r) => r.coverage },
];

/** Two bar charts side by side, because the point is the trade between them. */
export function renderEvaluation(recommenders: Recommender[]): string {
  const charts = panels
    .map(
      (panel) => `
            <div class="bars" role="group" aria-label="${esc(panel.title)}">
              <p class="bars-title">${esc(panel.title)}</p>
              <ul role="list">${recommenders
                .map(
                  (r) => `
                <li class="bar${r.own ? " bar--own" : ""}">
                  <span class="bar-name">${esc(r.name)}</span>
                  <span class="bar-track" style="--part: ${panel.value(r)}"><span class="bar-fill"></span><span class="bar-value">${percent(panel.value(r))}</span></span>
                </li>`,
                )
                .join("")}
              </ul>
            </div>`,
    )
    .join("");
  return `<div class="bars-pair">${charts}
          </div>`;
}
