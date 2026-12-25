/**
 * Every number on the page links to the file it comes from. The commit is
 * pinned, so a link keeps showing the value it is quoted for after the
 * repository moves on. To refresh a number, update it and its commit together.
 */
const GITHUB = "https://github.com/FlorentLatifi";

export const repositories = {
  cinetaste: { url: `${GITHUB}/cinetaste`, commit: "10890b434346d70077f38ed20ecac724252c001b" },
  pragu: { url: `${GITHUB}/Pragu`, commit: "dfa3edf0ca3bea1b1165739c24add7eeb01fcd02" },
  thesis: {
    url: `${GITHUB}/Code-Smell-Detection-and-Refactoring-Recommendations`,
    commit: "ff278872d5b7d4fd65d9fde4e06ef3909b8f712b",
  },
  gjurme: { url: `${GITHUB}/Gjurm-`, commit: "775325bba4ffabcb40a421366386151311b4da01" },
};

export type RepositoryKey = keyof typeof repositories;

function isRepositoryKey(key: string): key is RepositoryKey {
  return key in repositories;
}

/** Turns `source:pragu/bench/results.json` into a permanent GitHub link. */
export function expandSources(html: string): string {
  return html.replace(/"source:([a-z]+)\/([^"]+)"/g, (_match, key: string, path: string) => {
    if (!isRepositoryKey(key)) throw new Error(`Unknown source repository "${key}"`);
    const { url, commit } = repositories[key];
    // GitHub shows Markdown rendered, without line numbers, unless asked for the plain file.
    const file = path.replace(".md#L", ".md?plain=1#L");
    return `"${url}/blob/${commit}/${file}"`;
  });
}
