# Starlight CSS — v0.01

A small, dependency-free stylesheet with the feel of a starry night: deep
space indigo, drifting nebula glows, a twinkling starfield, soft glassy
panels, and the quiet wonder of looking up. It is plain CSS with no build
step, so it works in any front-end stack.

---

## Table of contents

1. [What is Starlight CSS?](#what-is-starlight-css)
2. [Quick start](#quick-start)
3. [Theming (custom properties)](#theming-custom-properties)
4. [Components (class reference)](#components-class-reference)
5. [How it works — a guided tour](#how-it-works--a-guided-tour)
6. [What changed in v0.01](#what-changed-in-v001)
7. [Roadmap for v0.02](#roadmap-for-v002)
8. [Design notes](#design-notes)

---

## What is Starlight CSS?

Starlight CSS is a *theme layer*. It does two things:

1. **Styles your semantic HTML automatically** — `<h1>`, `<a>`, `<button>`,
   `<input>`, `<table>`, `<details>`, `<progress>`, and friends all pick up the
   night-sky look the moment you link the stylesheet. You do not have to add a
   class to get readable, on-theme text and controls.
2. **Provides small layout + "sky" components** via `st-` classes — glassy
   panels, glowing meters, pastel tags, soft notes, navigation, a twinkling
   star, coordinate readouts, a nebula swatch, and an orbit divider.

It is deliberately *not* a JavaScript library and *not* a CSS-in-JS system.
That is what makes it portable: link one file, override a few variables, done.

### What it looks like

- **Palette** — deep-space indigo, starlight-tinted white, a cool blue accent,
  a warm star gold, and the pink/teal/violet tints of nebula gas.
- **Typography** — an elegant serif for headings, a comfortable humanist sans
  for body text, and a monospace face for readouts and coordinates.
- **Shape** — generous rounded corners, thin 1px strokes, translucent glass
  surfaces over the starfield, and soft glows instead of hard shadows.
- **Backdrop** — the page itself is a piece of sky: layered radial gradients
  paint nebulae, two star layers (one twinkling) are sprinkled on top, and it
  all recolors with the palette.

---

## Quick start

### Plain HTML

```html
<link rel="stylesheet" href="style.css">
```

Optionally load the bundled Google Fonts (or use any faces you prefer):

```html
<link rel="stylesheet" href="https://fonts.googleapis.com/css2?family=Inter:wght@400;600&family=Spectral:ital,wght@0,300;0,500;0,600;1,400&family=Space+Mono:wght@400;700&display=swap">
```

### React

```jsx
import "./style.css";

export default function App() {
  return (
    <main className="st-shell">
      <header className="st-top">
        <h1 className="st-brand">Starlight</h1>
        <span className="st-dim">v0.01</span>
      </header>
      <button className="st-solid">Log</button>
    </main>
  );
}
```

### Next.js (App Router)

Import the stylesheet once, in the root layout, so it applies to the whole app:

```jsx
// app/layout.js
import "./starlight-css/style.css";

export default function RootLayout({ children }) {
  return <html lang="en" data-theme="dark">{children}</html>;
}
```

> For Next.js you can also `import "./style.css"` from a `_app.js` (Pages
> Router) or `app/layout.js` (App Router). It is one global stylesheet; there
> is nothing to configure on the server.

### Vue / Svelte / Astro / etc.

```js
import "./style.css"; // anywhere you import global CSS
```

The point: **there is no framework API**. It is a stylesheet.

### Theme switching

| What you want                         | What you write                  |
| ------------------------------------- | ------------------------------- |
| Follow the OS light/dark setting      | `<html>` (no attribute)         |
| Force dark ("night", the default look)| `<html data-theme="dark">`      |
| Force light ("daybreak")              | `<html data-theme="light">`     |

---

## Theming (custom properties)

Everything is driven by custom properties declared on `:root`. Override them
in your own stylesheet (loaded *after* this one) to recolor the whole library.

### Core tokens (the ones you will actually change)

| Token             | Night default | Daybreak default | Purpose                                   |
| ----------------- | ------------- | ---------------- | ----------------------------------------- |
| `--st-bg`         | `#0b1026`     | `#eef1fb`        | Page background                           |
| `--st-fg`         | `#e8ecff`     | `#171d3a`        | Text color                                |
| `--st-accent`     | `#8ab6ff`     | `#4f63c9`        | Links, buttons, meters, focus             |
| `--st-star`       | `#ffd9a0`     | `#b4832a`        | Star gold: sparkles, readouts, gradients  |
| `--st-danger`     | `#ff7b8f`     | `#c2355b`        | Errors / faults                           |
| `--st-ok`         | `#7fe0b0`     | `#1f7a52`        | Success / calm                            |
| `--st-warn`       | `#ffd166`     | `#a06a00`        | Caution                                   |
| `--st-font`       | `Inter`       | (same)           | Body typeface                             |
| `--st-display`    | `Spectral`    | (same)           | Headings and quotes                       |
| `--st-mono`       | `Space Mono`  | (same)           | Readouts / coordinates / code             |
| `--st-radius`     | `12px`        | (same)           | Corner radius of cards and controls       |
| `--st-border-w`   | `1px`         | (same)           | Stroke width                              |

### Sky tokens

| Token                 | What it controls                                          |
| --------------------- | --------------------------------------------------------- |
| `--st-sky`            | The full page backdrop: nebulae plus the static starfield. Set to `none` to drop it. |
| `--st-twinkle-stars`  | The second star layer, animated on a fixed overlay. Set to `none` to drop the twinkling (the demo's "Twinkle" checkbox does this live). |

Both are lists of `radial-gradient()`s, so you can add, remove, or recolor
stars and nebulae by replacing the list. The light theme redefines both with
dawn pastels and faint indigo stars.

### Derived tokens

These are computed with `color-mix()` from `--st-bg`/`--st-fg` so they stay in
harmony automatically. Override them only if you need an exact value:

`--st-bg-raised` (elevated surface), `--st-fg-dim` (muted text), `--st-line`
(borders), `--st-track` (empty gauge track), `--st-glow` (accent halo),
`--st-shadow` (soft shadow), `--st-accent-fg` (ink that reads on the accent).

### Example: a "magenta nebula" recolor

```css
:root {
  --st-bg: #160a1e;
  --st-fg: #f3e9f7;
  --st-accent: #d18aff;
  --st-star: #ffe3c2;
}
```

Because every rule reads from the variables, that four-line override re-themes
buttons, links, meters, focus rings, and selection at once.

---

## Components (class reference)

### Layout

| Class        | Purpose                                                        |
| ------------ | -------------------------------------------------------------- |
| `.st-shell`  | Page frame: centered, max-width, vertical gap                  |
| `.st-grid-2` | Two columns on ≥800px, one column below                        |
| `.st-stack`  | Vertical stack of children with even gap                       |
| `.st-row`    | Horizontal, wrapping row of children                           |
| `.st-actions`| Like `.st-row`, intended for button groups                     |
| `.st-table-wrap` | Horizontal-scroll wrapper for wide tables                 |

### Surfaces + sky

| Class                 | Purpose                                                        |
| --------------------- | -------------------------------------------------------------- |
| `.st-top`             | Soft glassy header bar                                         |
| `.st-brand`           | Title inside `.st-top`                                         |
| `.st-panel`           | Standard translucent "glass" card                              |
| `.st-star`            | Decorative four-point sparkle that twinkles                    |
| `.st-astro`           | Mono readout chip for coordinates and instrument data          |
| `.st-nebula`          | Decorative gradient swatch — a little piece of sky             |
| `.st-orbit`           | Decorative divider: a faint line with a glowing ring (use as `<hr class="st-orbit">`) |

### Content

| Class            | Purpose                                                     |
| ---------------- | ----------------------------------------------------------- |
| `.st-dim`        | Muted text                                                  |
| `.st-tag`        | Glowing pill badge; modifiers `--ok`, `--warn`, `--danger`  |
| `.st-note`       | Soft callout with a colored left edge; modifiers `--ok`, `--warn`, `--danger` |
| `.st-nav`        | Soft pill navigation                                        |
| `.st-split`      | Label/value readout row (e.g. `Visibility ▏ 72`)            |
| `.st-meter`      | Glowing spectral gauge; set `--st-value: 72%` to fill it    |

### Forms

| Class         | Purpose                                                        |
| ------------- | -------------------------------------------------------------- |
| `.st-field`    | Labeled input: label on top, styled like a console readout     |
| `.st-check`    | Checkbox/radio next to its label on one line                   |
| `.st-btn`      | Make any element look like a button (`<a class="st-btn">`)     |
| `.st-solid`    | Filled (star-gradient) button variant                          |

---

## How it works — a guided tour

This section is for readers who know programming fundamentals and want to
understand *why* the code is shaped the way it is.

### 1. Custom properties are the "API"

A CSS custom property is a variable. It is declared with `--name: value` and
read back with `var(--name)`. Starlight CSS declares a palette on `:root` and
then **never hardcodes a color again** — every rule says `var(--st-accent)`
instead of `#8ab6ff`.

```css
:root { --st-accent: #8ab6ff; }
a { color: var(--st-accent); }
```

The payoff is exactly the same as using constants in code: change the constant
in one place, and every consumer updates. That is how the four-line "magenta
nebula" recolor above re-themes the whole library.

### 2. `color-mix()` derives a second palette for free

Hand-authoring "a slightly lighter version of the background" for every theme
is error-prone. Instead, the derived tokens *compute* the tint:

```css
--st-bg-raised: color-mix(in srgb, var(--st-fg) 7%, var(--st-bg));
```

Read this as: *"blend 7% of the foreground color into the background color,
in the sRGB color space."* Because it is computed from the current theme's
values, it automatically adapts when the theme switches. `color-mix()` is
supported in all current evergreen browsers.

### 3. Night and daybreak are just two variable assignments

There is no separate "light stylesheet". The daybreak theme is a handful of
overrides scoped by an attribute selector:

```css
:root[data-theme="light"] { --st-bg: #eef1fb; /* ... */ }
```

That selector matches `<html data-theme="light">`. The media query below it
does the same thing but only when the OS *prefers* light and the user has not
explicitly pinned a theme with `data-theme="dark"`:

```css
@media (prefers-color-scheme: light) {
  :root:not([data-theme="dark"]) { /* same overrides */ }
}
```

`color-scheme: dark` / `light` tells the browser to render native widgets
(scrollbars, form controls) in a matching tone.

### 4. The sky is one layered `background-image`

The page backdrop is a single declaration on `body` built from layers, listed
topmost first:

1. a static starfield — fifteen tiny `radial-gradient()` dots at fixed
   positions (a few in star gold, the rest starlight white),
2. two or three large soft `radial-gradient()`s fading to `transparent`,
   which read as nebula glows along the edges.

The whole stack lives in `--st-sky`, so `--st-sky: none` removes the backdrop
in one line. A second, smaller star list (`--st-twinkle-stars`) is painted on
`body::after`, a fixed full-screen overlay with a negative `z-index` and
`pointer-events: none`, and that layer is the one that twinkles.

### 5. Twinkle is an opacity loop, gated by reduced motion

```css
body::after {
  background-image: var(--st-twinkle-stars);
  animation: st-twinkle 4.5s ease-in-out infinite;
}
@keyframes st-twinkle {
  0%, 100% { opacity: 0.35; }
  50%      { opacity: 1; }
}
```

Animating `opacity` fades the whole star layer in and out — no layout, no
repaint of positions, so it is cheap. The sparkle glyph (`.st-star`) runs the
same idea with a scale. Both animations switch off under
`@media (prefers-reduced-motion: reduce)`.

### 6. Glass is translucency, not magic

Panels and the header use `color-mix()` to make their raised surface partly
transparent and `backdrop-filter: blur(10px)` to frost whatever is behind
them — so the starfield visibly glows through the UI. Without
`backdrop-filter` support the panel simply reads as a slightly tinted card,
which is why the fallback mix stays mostly opaque.

### 7. Progressive enhancement, not lock-in

- Semantic tags are styled **globally**, so content is readable with zero
  classes. Classes only add layout and decoration.
- `:focus-visible` keeps a visible keyboard focus ring without painting one on
  every mouse click.
- `@media (prefers-reduced-motion: reduce)` disables the twinkle and sparkle.
- `prefers-color-scheme` and `data-theme` both work, so the library honors
  system settings *and* lets apps force a brand theme.

---

## What changed in v0.01

This is the **first alpha** — there is no prior version to diff against.
Everything is new:

- Full semantic element base: body, headings, links, lists, tables, code,
  blockquotes, `hr`, `kbd`, `details`/`summary`, and `fieldset`/`legend`.
- Form controls: buttons (`.st-btn`, `.st-solid`), text/textarea/select,
  checkboxes, radios, color, and range inputs, plus a native `progress` bar.
- Layout primitives: `.st-shell`, `.st-grid-2`, `.st-stack`, `.st-row`,
  `.st-actions`, `.st-table-wrap`.
- Sky components: `.st-top`, `.st-panel`, `.st-star`, `.st-astro`,
  `.st-nebula`, `.st-orbit`, `.st-tag`, `.st-note`, `.st-nav`.
- Readouts: `.st-split`, `.st-meter` (with `--st-value`).
- Theming: a 7-token core palette plus the `--st-sky`/`--st-twinkle-stars`
  backdrop tokens, night and daybreak themes, `data-theme` overrides, and
  `prefers-color-scheme` support.
- Accessibility: keyboard focus rings, `aria`-friendly demo, reduced-motion
  guard for the twinkle and sparkle animations.

---

## Roadmap for v0.02

Prioritized ideas for the next version. Each is intentionally scoped so it can
ship as its own small release.

1. **Component modifiers** — filled/outline tag and note variants, a
   "supernova" danger-flash panel state, and a full-width footer "horizon".
2. **More sky furniture** — a constellation divider (stars joined by lines),
   a moon-phase indicator, and a "shooting star" accent animation, all drawn
   with CSS.
3. **Layout helpers** — `.st-grid-3`/`.st-grid-auto`, a `.st-center` utility,
   and a `.st-panel--flush` modifier.
4. **Fine-grained motion** — per-star twinkle (staggered delays via
   `nth-child` on a `.st-starfield` component), always gated behind
   `prefers-reduced-motion`.
5. **Utility classes** — spacing and text utilities for one-off layout needs.
6. **Distribution niceties** — a minified build, a `package.json` with an
   `"exports"` map so `import "starlight-css/style.css"` resolves cleanly, and
   a demo that doubles as a visual regression page.

---

## Design notes

- **Night is the default** — "starry nights" is the brief, so the default look
  is the deep-space palette; "daybreak" is the light alternative.
- **Stars are gradients, not images** — every star is a one-pixel
  `radial-gradient` dot, and the nebulae are large soft gradients, so the
  whole sky is a single file and scales crisply at any DPI.
- **The twinkle is opt-out** — it is on by default for the wonder of it, but
  one variable (`--st-twinkle-stars: none`) removes it, the demo's "Twinkle"
  checkbox toggles it live, and reduced-motion users never see it.
- **Glass, not glow-only** — depth comes from translucency over the starfield
  plus soft shadows, so panels feel lit by the sky behind them.
- **Contrast stays gentle but legible** — nothing is pure black on pure white;
  even the danger pink is softened so the interface never glares at night.
