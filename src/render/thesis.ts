import { esc } from "./html.ts";

/**
 * Real code with long lines. On a narrow screen a line wraps under its own
 * indentation instead of running off the edge, before a dot where it can.
 * `marked` picks out one line.
 */
export function renderCode(code: string, marked: string): string {
  const lines = code
    .split("\n")
    .map((line) => {
      const on = line.includes(marked);
      const indent = line.length - line.trimStart().length;
      return `<span class="line${on ? " line--marked" : ""}" style="--indent: ${indent}">${esc(line).replaceAll(").", ")<wbr>.")}\n</span>`;
    })
    .join("");
  return `<pre class="code" translate="no"><code>${lines}</code></pre>`;
}
