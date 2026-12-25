# Design

Overrides the identity and tokens of the global `~/.claude/DESIGN.md`. The values live in `src/style.css`.

## Who it is for

A recruiter with 30 seconds, then an engineer with 10 minutes. The first needs who, what and how to write back. The second needs evidence.

## The idea

**Everything here says why.** CineTaste, the main project, prints the reason for each pick as a film subtitle. The whole page borrows that device: a real thing on screen, and under it, in yellow on black, the reason. The subtitle bar is the one memorable element. Everything around it stays quiet.

Rules for the subtitle bar:

- It sits directly under a real artefact: a frame from the live app, a scanned screen, a code change, a set of headlines.
- It gives a reason or a verdict in one or two short sentences. It never carries a slogan or a label.
- Nothing else on the page has this yellow on black. Pragu's signs have a yellow of their own, and stay on the phone.

## Each project looks like what it does

| Section | Shown as | Its own material |
|---|---|---|
| CineTaste | A screening: black band, film frames, subtitles | Frames from one real session of the live app |
| Gjurmë | The headlines, in the outlets' words | One story, 17 November 2026 |
| Thesis | One refused change | Real code from Apache Geode |
| Pragu | The marked bin on a shopping cart | Its own report on its own test app |

Size follows priority. CineTaste is the only full case study and the only project pictured on the first screen. Gjurmë, the thesis and Pragu are one short row each, in that order, under Other projects.

## Case study skeleton

Only CineTaste has one. After the proof comes the outcome: one large figure, read as part of its sentence, with its chart beside it. This is the one place where the type gets loud. Then three questions: **What was hard**, **How I measured it**, **Where it falls short**. The rows of the other projects say what it does, one result and one limit. An underlined number links to the file it comes from, at a fixed commit.

## Tokens

| Token | Light | Dark | Use |
|---|---|---|---|
| `--ground` | `#e6e8ea` | `#211712` | Page |
| `--sheet` | `#f7f8f8` | `#2c201a` | Code and headlines |
| `--ink` | `#131313` | `#f6efe9` | Text |
| `--quiet` | `#4b5054` | `#cbb9ad` | Secondary text |
| `--line` | `#6c7277` | `#9a8375` | Control borders, axes |
| `--hair` | `#c2c7cb` | `#4b3a30` | Row dividers |
| `--button` | `#000000` | `#fff29e` | Main action |
| `--screen` | `#000000` | `#000000` | Subtitle bars, the screening |
| `--subtitle` | `#fff29e` | `#fff29e` | Subtitles, the focus of a chart on black |
| `--sign` | `#ffd400` | `#ffd400` | Pragu's marks only |
| `--was` | `#fbd9d3` | `#5a2a22` | The line that stopped a change |

The greys are the studio backdrop of the portrait. The dark ground is the brown of that same backdrop at night, so the photo belongs in both themes.

- **Type:** one family, Archivo Variable. Names and headings use its condensed width (72%, 700), text uses normal width. Code uses a monospace font the visitor already has.
- **Scale:** 13 for code, then 14, 17, 20, 22, 22 to 32 for the rows of About me, 26 to 42 for its opening, 36 to 80 for headings, 64 to 128 for the outcome figure and 52 to 110 for the name.
- **Space:** 4, 8, 12, 16, 24, 32, 48, 64, and 72 to 144 between sections.
- **Columns:** one on a phone, two from 768px. From 928px, a heading and the block under it share the same grid line.
- **Radius:** 6px on things you can press. Pictures, bars and sheets have square corners, like a screen.
- **No shadows.** Surfaces are told apart by colour.

## Motion

Only as an answer to an action: opening the menu, jumping to a section. A line under the top bar shows how far down the page you are, and moves only with the scroll. Nothing moves by itself. `prefers-reduced-motion` turns all of it off.

## Loading

Only the first screen is laid out while the page opens. The other sections follow one by one (`src/ui/opening.ts`), because laying out all of them at once blocked a slow phone for up to half a second. `content-visibility: auto` for good was tried and dropped: links to a section landed up to 600px away from it.

## What came from the reference, and what did not

Studied: ompatel.tech, December 2026, at 1440 and 390, in both themes.

| Taken | Changed to fit |
|---|---|
| Case study as text beside the product | The product is annotated, and the reason sits under it |
| A large figure for each result | It comes with its chart, how it was measured and where it fails |
| Experience as open rows with large titles | Grouped by kind, with the date on the right |
| Command menu on Ctrl K | It also searches by technology, and it is the phone menu |
| Active section filled in the navigation | Opaque bar, so it never covers text |
| Reading progress line | In the ink colour, and only where CSS can tie it to the scroll |
| The address as the largest thing in the contact section | The other links are labelled below it |
| Light and dark bands | Black is reserved for the screening and the end |

Left out: loading screen, custom cursor, moving technology ticker, numbers that count up (they show wrong values on the way), floating status card, tag pills, numbered eyebrows, serif italics in headings. A chart of the days with commits was built and dropped, because it showed activity and not results.
