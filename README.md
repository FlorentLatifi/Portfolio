# Florent Latifi, portfolio

Personal site: **[florentlatifi.vercel.app](https://florentlatifi.vercel.app)**

A single page about CineTaste, my main project: what was hard, how I measured it and where it falls short. Gjurmë, my thesis and Pragu follow as short rows.

## How it's built

- **Vite + TypeScript**, no framework.
- **Content is data.** Projects and results live in `src/data/` as typed objects.
- **Rendered at build time.** A small Vite plugin in `vite.config.ts` turns that data into HTML and writes it into `index.html`, so the page ships as plain HTML. It reads fine without JavaScript, and crawlers and link previews see the full content.
- **Numbers link to their source.** In `index.html`, `href="source:pragu/bench/results.json"` becomes a GitHub link at a fixed commit, so it keeps showing the value it is quoted for. The commits are in `src/data/sources.ts`.
- **JavaScript only adds:** the Ctrl K menu, the theme switch, the copy button and the marked section in the navigation.
- **Light and dark themes** follow the system setting until the visitor picks one; the choice is remembered.

The design, its tokens and the reasons behind them are in [DESIGN.md](DESIGN.md).

## Run it

```bash
npm install
npm run dev      # local dev server
npm test         # needs Node 22.18 or later, which runs TypeScript directly
npm run build    # type-check and build to dist/
npm run preview  # serve the production build
```

## Update a number

1. Change the value in `src/data/`, or in the text of `index.html`.
2. Change the repository's commit in `src/data/sources.ts` to one that contains the new value, and check the line numbers of its links.
3. Run `npm test` and `npm run build`.

## Structure

```
index.html            page structure and text; <!-- render:name --> marks generated parts
vite.config.ts        build-time rendering plugin
src/data/             projects, results, source commits
src/render/           data to HTML
src/ui/               menu, theme, copy button, navigation, opening
src/style.css         tokens and all styles
tests/                menu search, and the built page: links, pictures, sources
public/               CV, images (frames and scans in img/proof), favicon, robots.txt, sitemap.xml
```
