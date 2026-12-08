import '../../starlight-css/v0_01/style.css'
import { mountShowcase } from '@/showcase'
import type { LibraryConfig } from '@/showcase'

const config: LibraryConfig = {
  prefix: 'st',
  name: 'Starlight',
  version: 'v0.01 alpha',
  intro: 'A starry night, bottled in CSS. Nebulae, twinkling stars, and the deep quiet of the sky.',
  storageKey: 'st-theme',
  toggleLabels: { onLight: 'Night mode', onDark: 'Daybreak mode' },
  palette: { bg: '#0b1026', fg: '#e8ecff', accent: '#8ab6ff' },
  lightPalette: { bg: '#eef1fb', fg: '#171d3a', accent: '#4f63c9' },
  notes: [
    'Link the stylesheet. Semantic tags pick up the night sky.',
    'Night and daybreak are both wired. Set data-theme to pin one.',
    'Override --st-bg, --st-fg, and --st-accent to recolor.',
    'Corners stay soft, and the glow stays gentle by design.',
  ],
  form: {
    fieldLabel: 'Observer',
    fieldValue: 'Vega-7',
    selectOptions: ['Deep field', 'Nebula rim', 'Event horizon'],
    textareaValue: 'Clear skies. The nebula is bright tonight.',
    rangeLabel: 'Exposure',
    checkLabel: 'Twinkle',
    submitLabel: 'Log',
  },
  meters: ['Visibility', 'Seeing', 'Wonder'],
  quote: 'v0.01 is the first alpha. Night and daybreak ship together; the sky is the configuration surface.',
  usageDetail:
    'One file. Semantic tags pick up the night sky on their own. Panels, meters, tags, and notes are classes. Point --st-font, --st-display, and --st-mono at any faces. Omit the webfonts and the stacks fall back to system faces.',
  customize: (ctx) => {
    // A twinkling sparkle rides in the intro line.
    const star = document.createElement('span')
    star.className = ctx.cls('star')
    ctx.find('#intro').append(' ', star)

    // Nebula swatch and a coordinate chip in the Components panel.
    const nebula = document.createElement('div')
    nebula.className = ctx.cls('nebula')
    nebula.textContent = 'Carina drift — sector 7'

    const astro = document.createElement('span')
    astro.className = ctx.cls('astro')
    astro.textContent = 'RA 05h 35m · DEC −05° 23′'

    const notes = ctx.find(`#components .${ctx.cls('stack')}`)
    notes.before(nebula, astro)

    // Coordinates above the token table.
    const observatory = document.createElement('p')
    observatory.className = ctx.cls('astro')
    observatory.textContent = 'OBS 42.7° N · 71.1° W · ALT 2,400 m'
    ctx.find('#readout-side').prepend(observatory)

    // Orbit divider after the Readout panel.
    const orbit = document.createElement('hr')
    orbit.className = ctx.cls('orbit')
    orbit.setAttribute('role', 'presentation')
    ctx.find('#readout').after(orbit)

    // The "Twinkle" checkbox in the Entry form toggles the twinkling layer.
    const twinkle = ctx.find<HTMLInputElement>('#entry-check')
    const apply = (): void => {
      if (twinkle.checked) {
        document.documentElement.style.removeProperty(ctx.token('twinkle-stars'))
      } else {
        document.documentElement.style.setProperty(ctx.token('twinkle-stars'), 'none')
      }
    }
    twinkle.addEventListener('change', apply)
    apply()
  },
}

mountShowcase(config)
