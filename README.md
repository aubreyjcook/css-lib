# CSS Library Demos

Four tiny, dependency-free CSS libraries — each a single stylesheet — plus a
[Vite](https://vite.dev/) + TypeScript demo app that showcases all of them on
the same set of components.

## The libraries

| Library | Folder | Look | Demo page |
| --- | --- | --- | --- |
| **Assembler CSS** | [assembler-css](assembler-css/assembler-css.md) | Hard-edged, pixel-crisp terminal (Fallout-style): zero radius, step shadows, scanlines, configurable color | `/assembler.html` |
| **Nightingale CSS** | [nightingale-css](nightingale-css/nightingale-css.md) | Late-night comfort: soft rounded cards, candlelight, glowing moon, dreaminess | `/nightingale.html` |
| **Highway CSS** | [highway-css](highway-css/highway-css.md) | The open road: guide signs, route shields, mile markers, odometer glow | `/highway.html` |
| **Starlight CSS** | [starlight-css](starlight-css/starlight-css.md) | Starry nights: deep space, nebula glows, a twinkling starfield, glassy panels | `/starlight.html` |

Each library lives in its own folder under `*/v0_01/`:

```
<library>-css/
  <library>-css.md   the library's purpose and agenda
  v0_01/
    style.css        the library (the only file consumers need)
    index.html       a standalone demo page (opens directly, no build step)
    README.md        docs: tokens, components, theming, roadmap
```

All four libraries share the same structure — semantic tags are styled
globally, and `*-shell`, `*-panel`, `*-meter`, `*-tag`, `*-note`, and friends
add layout and components. Only the class prefix (`asm-`, `ng-`, `hw-`,
`st-`) and the aesthetic differ, which is what makes them easy to compare.

## The demo app

The root Vite app presents the libraries:

| Page | What it shows |
| --- | --- |
| `/` | The hub: one card per library with palette swatches, feature chips, and a mini preview |
| `/assembler.html` | The shared component showcase styled by Assembler CSS |
| `/nightingale.html` | The same showcase styled by Nightingale CSS |
| `/highway.html` | The same showcase styled by Highway CSS |
| `/starlight.html` | The same showcase styled by Starlight CSS |

Every demo page renders the **same component set** — header bar, navigation,
buttons, tags, notes, a form, meters, a token table, and a usage snippet — so
the four looks sit side by side. Each page imports the real stylesheet from
its library folder (no copies), plus:

- a **theme toggle** (`data-theme` on `<html>`, persisted in `localStorage`),
- **live palette pickers** that override the `--*-bg` / `--*-fg` / `--*-accent`
  tokens,
- **library-specific extras**: scanlines and a blinking caret (Assembler), the
  glowing moon and script flourish (Nightingale), route shields, signs, an
  odometer, and the road divider (Highway), the twinkling sparkle, nebula
  swatch, coordinate readouts, and orbit divider (Starlight).

## Layout

```
index.html                 Hub page. Loads /src/main.ts.
assembler.html             Assembler demo page. Loads /src/demos/assembler.ts.
nightingale.html           Nightingale demo page.
highway.html               Highway demo page.
starlight.html             Starlight demo page.
src/main.ts                Builds the hub cards into #app.
src/hub.css                Hub page styles, imported from main.ts.
src/showcase.ts            Shared showcase renderer: builds the same component
                           set for any library prefix, then wires the theme
                           toggle, palette pickers, and form.
src/demos/assembler.ts     Demo entries; each imports its library's real
src/demos/nightingale.ts   stylesheet from <library>-css/v0_01/style.css.
src/demos/highway.ts
src/demos/starlight.ts
src/el.ts                  Small createElement helper used by both pages.
src/vite-env.d.ts          Types for import.meta.env.
vite.config.ts             Vite: @ alias, dev-server port, multi-page inputs.
.npmrc                     pnpm: hoisted node_modules (see below).
assembler-css/             The four libraries (stylesheets, standalone demos,
nightingale-css/           docs). Not part of the demo app itself.
highway-css/
starlight-css/
```

## Quick start

Node.js 22.12 or newer and pnpm 11. The package manager is pinned in
`package.json` (`packageManager`).

```powershell
if (-not (Test-Path .env)) { Copy-Item .env.example .env }
pnpm install
pnpm dev
```

Open http://localhost:5173 for the hub, then follow the cards to the four demo
pages.

`.npmrc` sets `node-linker=hoisted`. Vite 8 and TypeScript 7 resolve parts of
themselves at runtime (rolldown, the native `tsc` binary), which breaks behind
pnpm's default junction-based layout on some Windows setups; a flat
`node_modules` avoids the problem entirely. Run `pnpm install` once after
pulling these changes so pnpm re-links the dependencies.

```powershell
pnpm typecheck   # tsc only
pnpm build       # typecheck, then write dist/ with all five pages
pnpm preview     # serve dist/
```

## Using a library in your own project

The libraries themselves need no build step and no framework: link the
stylesheet and go. Each library's `v0_01/README.md` covers quick starts for
plain HTML, React, Next.js, Vue, Svelte, and friends, plus the full token and
component reference.

## Adding a library

1. Create `<name>-css/` with the agenda file and a `v0_01/` folder holding
   `style.css`, a standalone `index.html`, and a `README.md`.
2. Give the library the same structural classes as the others, prefixed with
   its own tag (`asm-`, `ng-`, `hw-`, `st-`), so the shared showcase works
   unchanged.
3. Add an HTML entry `<name>.html` and a `src/demos/<name>.ts` that imports the
   stylesheet and calls `mountShowcase` (see the existing entries).
4. Register the new page in the `pages` map of `vite.config.ts` and add a card
   to the hub in `src/main.ts`.

## Documentation

- [Initialization](docs/initialization.md) — prerequisites, copying this repo, and scaffolding with `pnpm create vite`.
- [Configuration](docs/configuration.md) — the TypeScript configs, Vite, the HTML entries, and env variables.
- [Setup](docs/setup.md) — install, scripts, the dev server, the production build, and the editor.
- [Layouts and UIs](docs/ui.md) — building the page from TypeScript and the DOM, laying it out with CSS, and when to reach for a framework.
