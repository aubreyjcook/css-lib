import '../../nightingale-css/v0_01/style.css'
import { mountShowcase } from '@/showcase'
import type { LibraryConfig } from '@/showcase'

const config: LibraryConfig = {
  prefix: 'ng',
  name: 'Nightingale',
  version: 'v0.01 alpha',
  intro: 'Comfort, dreaminess, and the quiet hours. Soft cards, candlelight, and a glowing moon.',
  storageKey: 'ng-theme',
  toggleLabels: { onLight: 'Midnight mode', onDark: 'Dawn mode' },
  palette: { bg: '#191330', fg: '#ece6f7', accent: '#c3a3f2' },
  lightPalette: { bg: '#f6f1ea', fg: '#2c2540', accent: '#7b5fb8' },
  notes: [
    'Link the stylesheet. Semantic tags pick up the night look.',
    'Dark and light ship together. Set data-theme to pin one.',
    'Override --ng-bg, --ng-fg, and --ng-accent to recolor.',
    'Corners stay rounded and shadows stay soft by design.',
  ],
  form: {
    fieldLabel: 'Name',
    fieldValue: 'Lark',
    selectOptions: ['Twilight', 'Midnight', 'Small hours'],
    textareaValue: 'The lamp is low, and the house is quiet.',
    rangeLabel: 'Warmth',
    checkLabel: 'Soft music',
    submitLabel: 'Rest',
  },
  meters: ['Moon phase', 'Candle', 'Cozy'],
  quote: 'v0.01 is the first alpha. Dark and light ship together; the palette is the configuration surface.',
  usageDetail:
    'One file. Semantic tags pick up the night look on their own. Cards, tags, notes, meters, and the moon are classes. Point --ng-font, --ng-display, and --ng-script at any faces. Omit the webfonts and the stacks fall back to system faces.',
  customize: (ctx) => {
    // The glowing moon rides in the intro line.
    const moon = document.createElement('span')
    moon.className = ctx.cls('moon')
    ctx.find('#intro').append(' ', moon)

    // Handwritten flourish and a quiet quote in the Components panel.
    const dream = document.createElement('p')
    dream.className = ctx.cls('dream')
    dream.textContent = 'soft light, no hurry'

    const quote = document.createElement('blockquote')
    quote.textContent =
      'Everything here is rounded, low-contrast, and gentle. Cards float on soft shadows instead of hard edges.'

    const notes = ctx.find(`#components .${ctx.cls('stack')}`)
    notes.before(dream, quote)
  },
}

mountShowcase(config)
