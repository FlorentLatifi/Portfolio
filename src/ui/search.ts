export interface Entry {
  label: string;
  keywords: string[];
}

export interface Match {
  /** The keyword that matched, when the label alone did not */
  keyword?: string;
}

/** Lower case and without accents, so "gjurme" finds "Gjurmë". */
const plain = (text: string): string =>
  text
    .normalize("NFD")
    .replace(/\p{Diacritic}/gu, "")
    .toLowerCase()
    .trim();

/** Does an entry answer the query? Every word has to be found in it somewhere. */
export function match(query: string, entry: Entry): Match | null {
  const words = plain(query).split(/\s+/).filter(Boolean);
  const label = plain(entry.label);
  const missing = words.filter((word) => !label.includes(word));
  if (missing.length === 0) return {};

  const keyword = entry.keywords.find((k) => missing.every((word) => plain(k).includes(word)));
  return keyword === undefined ? null : { keyword };
}
