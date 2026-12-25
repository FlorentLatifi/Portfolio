import type { RepositoryKey } from "./sources.ts";

export interface Link {
  label: string;
  href: string;
}

export interface Project {
  /** Also the section id and the key of its repository */
  slug: RepositoryKey;
  /** The one shown as a full case study. Its first link is a main action. */
  main?: boolean;
  name: string;
  /** What it is, in a few words, for the menu */
  what: string;
  /** Taken from the project's manifests. Also what the menu searches. */
  builtWith: string[];
  links: Link[];
}

/** One recommendation from the live app, with the subtitle it printed */
export interface Pick {
  film: string;
  /** Path without the "-480.webp" suffix */
  image: string;
  /** The subtitle, one entry per line */
  reason: string[];
}

export interface Recommender {
  name: string;
  /** Share of users who got back at least one film hidden from the recommender */
  hitRate: number;
  /** Share of the catalog that was ever recommended to anyone */
  coverage: number;
  own?: boolean;
}

export interface Headline {
  outlet: string;
  text: string;
  english: string;
  href: string;
}
