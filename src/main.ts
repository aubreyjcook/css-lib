import { el } from '@/el'
import './hub.css'

interface LibraryCard {
  /** Key that picks the per-library preview styles in hub.css. */
  key: 'asm' | 'ng' | 'hw' | 'st'
  name: string
  meta: string
  description: string
  /** The library's default dark palette: background, foreground, accent. */
  swatches: [string, string, string]
  chips: string[]
  demoPath: string
  sourcePath: string
}

const libraries: LibraryCard[] = [
  {
    key: 'asm',
    name: 'Assembler CSS',
    meta: 'v0.01 alpha · terminal interface',
    description:
      'Hard-edged, pixel-crisp UI in the style of a Fallout terminal: zero corner radius, chunky step shadows, scanlines, and a palette you can recolor live. Light and dark ship together.',
    swatches: ['#110e09', '#f3e6c5', '#ffb347'],
    chips: ['zero radius', 'hard step-shadows', 'scanlines', 'pixel display face'],
    demoPath: '/assembler.html',
    sourcePath: 'assembler-css/v0_01/style.css',
  },
  {
    key: 'ng',
    name: 'Nightingale CSS',
    meta: 'v0.01 alpha · late-night comfort',
    description:
      'The quiet hours as a stylesheet: deep indigo, soft lavender, candlelight, rounded corners, and gentle shadows. Dreamy, low-contrast, and calm. Dark and light ship together.',
    swatches: ['#191330', '#ece6f7', '#c3a3f2'],
    chips: ['soft shadows', 'rounded corners', 'moon glow', 'handwritten script'],
    demoPath: '/nightingale.html',
    sourcePath: 'nightingale-css/v0_01/style.css',
  },
  {
    key: 'hw',
    name: 'Highway CSS',
    meta: 'v0.01 alpha · the open road',
    description:
      'The road in CSS: asphalt, faded yellow paint, green guide signs, route shields, and the steady amber glow of an odometer. Condensed roadside lettering. Dark and light ship together.',
    swatches: ['#0d0f13', '#ece7dc', '#ffb52e'],
    chips: ['route shields', 'guide signs', 'odometer glow', 'road divider'],
    demoPath: '/highway.html',
    sourcePath: 'highway-css/v0_01/style.css',
  },
  {
    key: 'st',
    name: 'Starlight CSS',
    meta: 'v0.01 alpha · starry night',
    description:
      'A starry night as a stylesheet: deep-space indigo, drifting nebula glows, a twinkling starfield, and soft glassy panels lit by the sky behind them. Night and daybreak ship together.',
    swatches: ['#0b1026', '#e8ecff', '#8ab6ff'],
    chips: ['twinkling starfield', 'nebula glows', 'glass panels', 'orbit divider'],
    demoPath: '/starlight.html',
    sourcePath: 'starlight-css/v0_01/style.css',
  },
]

function swatches(colors: [string, string, string]): HTMLElement {
  const names = ['background', 'foreground', 'accent']
  const row = el('div', { class: 'swatches' })
  colors.forEach((color, index) => {
    const chip = el('span', { class: 'swatch' })
    chip.style.backgroundColor = color
    chip.title = `${names[index]} ${color}`
    row.append(chip)
  })
  return row
}

function preview(): HTMLElement {
  return el(
    'div',
    { class: 'preview' },
    el('span', { class: 'sample sample--btn', text: 'Confirm' }),
    el('span', { class: 'sample sample--btn sample--ghost', text: 'Cancel' }),
    el('span', { class: 'sample sample--tag', text: 'Nominal' }),
  )
}

function chips(labels: string[]): HTMLElement {
  return el(
    'ul',
    { class: 'chips' },
    ...labels.map((label) => el('li', { class: 'chip', text: label })),
  )
}

function libraryCard(lib: LibraryCard): HTMLElement {
  const cta = el('a', { class: 'card__cta', text: 'Open demo' })
  cta.href = lib.demoPath

  return el(
    'article',
    { class: `card card--${lib.key}` },
    el(
      'header',
      { class: 'card__head' },
      el('h2', { class: 'card__name', text: lib.name }),
      el('span', { class: 'card__meta', text: lib.meta }),
    ),
    el('p', { class: 'card__desc', text: lib.description }),
    swatches(lib.swatches),
    preview(),
    chips(lib.chips),
    el(
      'footer',
      { class: 'card__foot' },
      cta,
      el('code', { class: 'card__src', text: lib.sourcePath }),
    ),
  )
}

function mountHub(): void {
  const app = document.querySelector<HTMLDivElement>('#app')
  if (!app) {
    throw new Error('Missing #app')
  }

  app.replaceChildren(
    el(
      'div',
      { class: 'hub' },
      el(
        'header',
        { class: 'hub__head' },
        el('h1', { text: 'CSS Library Demos' }),
        el(
          'p',
          {
            text:
              'Four tiny, dependency-free CSS libraries — each one a single stylesheet. ' +
              'Every demo page renders the same set of components, so the looks are easy to compare. ' +
              'Each page has a theme toggle and live palette pickers.',
          },
        ),
      ),
      el('div', { class: 'hub__grid' }, ...libraries.map(libraryCard)),
      el(
        'footer',
        { class: 'hub__foot' },
        el(
          'p',
          {
            text:
              'Each library ships in its own folder with the stylesheet, a standalone demo page, and full docs. ' +
              'Run pnpm dev and open the demo pages — no build step is needed to use any library.',
          },
        ),
      ),
    ),
  )
}

mountHub()
