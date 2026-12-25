import { defineConfig, type Plugin } from "vite";
import { picks, recommenders } from "./src/data/cinetaste.ts";
import { contact } from "./src/data/contact.ts";
import { joined } from "./src/data/gjurme.ts";
import { projects } from "./src/data/projects.ts";
import { expandSources } from "./src/data/sources.ts";
import { refusedCode } from "./src/data/thesis.ts";
import { renderEvaluation, renderPicks } from "./src/render/cinetaste.ts";
import { renderHeadlines } from "./src/render/gjurme.ts";
import { renderMenu } from "./src/render/menu.ts";
import { renderProjectEnd } from "./src/render/projects.ts";
import { renderCode } from "./src/render/thesis.ts";

/**
 * Renders the data-driven sections into index.html at build time, so the
 * page ships as plain HTML: readable without JavaScript, by crawlers, and
 * by link previews.
 */
function renderSections(): Plugin {
  const sections: Record<string, string> = {
    menu: renderMenu(projects, contact),
    picks: renderPicks(picks),
    evaluation: renderEvaluation(recommenders),
    "code-refused": renderCode(refusedCode, "return false"),
    joined: renderHeadlines(joined),
    ...Object.fromEntries(projects.map((p) => [`end-${p.slug}`, renderProjectEnd(p)])),
  };

  return {
    name: "render-sections",
    transformIndexHtml: {
      // Before Vite looks for assets, so images named in the data are seen too.
      order: "pre",
      handler(html) {
        const filled = html.replace(/<!--\s*render:([\w-]+)\s*-->/g, (_match, key: string) => {
          const section = sections[key];
          if (section === undefined) {
            throw new Error(`index.html asks for unknown section "${key}"`);
          }
          return section;
        });
        return expandSources(filled);
      },
    },
  };
}

export default defineConfig({
  plugins: [renderSections()],
});
