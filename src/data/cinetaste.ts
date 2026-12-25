import type { Pick, Recommender } from "./types.ts";

/**
 * One session of the live app on 25 December 2026: Parasite, Get Out and
 * Whiplash rated "Loved it". These are picks 9, 8, 11, 15 and 20 of the 20 it
 * returned, chosen because each gives a different kind of reason. Pick 1 is
 * the large frame in index.html.
 */
export const picks: Pick[] = [
  {
    film: "The Witch: Part 1",
    image: "/img/proof/pick-the-witch",
    reason: ["Tense, like Parasite.", "Choi Woo-shik is in this one\u00a0too."],
  },
  {
    film: "Memento",
    image: "/img/proof/pick-memento",
    reason: ["In the same tense mood as Get Out.", "Same theme: revenge."],
  },
  {
    film: "Prisoners",
    image: "/img/proof/pick-prisoners",
    reason: ["If you liked how tense Get Out was, try this.", "Same theme: kidnapping."],
  },
  {
    film: "Force Majeure",
    image: "/img/proof/pick-force-majeure",
    reason: ["Satirical and tense, like Parasite and Get Out."],
  },
  {
    film: "1987: When the Day Comes",
    image: "/img/proof/pick-1987",
    reason: ["Because you loved Parasite.", "Same theme: South Korea."],
  },
];

/** cinetaste README.md, lines 88 to 93 */
export const recommenders: Recommender[] = [
  { name: "Random", hitRate: 0.053, coverage: 0.918 },
  { name: "Most popular on TMDB", hitRate: 0.275, coverage: 0.013 },
  { name: "Most rated on MovieLens", hitRate: 0.444, coverage: 0.034 },
  { name: "CineTaste", hitRate: 0.418, coverage: 0.274, own: true },
];
