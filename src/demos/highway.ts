import '../../highway-css/v0_01/style.css'
import { mountShowcase } from '@/showcase'
import type { LibraryConfig, ShowcaseContext } from '@/showcase'

function routeShield(ctx: ShowcaseContext, text: string, modifier?: '--info' | '--warn'): HTMLSpanElement {
  const shield = document.createElement('span')
  shield.className = modifier ? ctx.cn('route', `route${modifier}`) : ctx.cls('route')
  shield.textContent = text
  return shield
}

function sign(ctx: ShowcaseContext, title: string, caption: string, modifier?: '--info' | '--warn'): HTMLElement {
  const box = document.createElement('div')
  box.className = modifier ? ctx.cn('sign', `sign${modifier}`) : ctx.cls('sign')
  const heading = document.createElement('h3')
  heading.textContent = title
  const text = document.createElement('p')
  text.className = ctx.cls('dim')
  text.textContent = caption
  box.append(heading, text)
  return box
}

const config: LibraryConfig = {
  prefix: 'hw',
  name: 'Highway',
  version: 'v0.01 alpha',
  intro: 'The open road, in CSS. Route signs, mile markers, and an odometer glow.',
  storageKey: 'hw-theme',
  toggleLabels: { onLight: 'Dark mode', onDark: 'Light mode' },
  palette: { bg: '#0d0f13', fg: '#ece7dc', accent: '#ffb52e' },
  lightPalette: { bg: '#f2eee4', fg: '#211d16', accent: '#c86a00' },
  notes: [
    'Link the stylesheet. Semantic tags pick up the road chrome.',
    'Dark and light ship together. Set data-theme to pin one.',
    'Override --hw-bg, --hw-fg, and --hw-accent to recolor.',
    'Sign colors stay constant across themes by design.',
  ],
  form: {
    fieldLabel: 'Callsign',
    fieldValue: 'RT-66',
    selectOptions: ['Interstate', 'State highway', 'Back road'],
    textareaValue: 'Long stretch. Fuel at half.',
    rangeLabel: 'Headlights',
    checkLabel: 'High beams',
    submitLabel: 'Depart',
  },
  meters: ['Fuel', 'Distance', 'Battery'],
  quote: 'v0.01 is the first alpha. Dark and light ship together; the palette is the configuration surface.',
  usageDetail:
    'One file. Semantic tags pick up the road chrome on their own. Signs, route shields, meters, tags, and notes are classes. Point --hw-font, --hw-display, and --hw-mono at any faces. Omit the webfonts and the stacks fall back to system faces.',
  customize: (ctx) => {
    // Mile-marker chip in the intro line.
    const mile = document.createElement('span')
    mile.className = ctx.cls('mile')
    mile.textContent = 'mile 001'
    ctx.find('#intro').append(' ', mile)

    // Route shields and guide signs in the Components panel.
    const shields = document.createElement('div')
    shields.className = ctx.cls('row')
    shields.append(routeShield(ctx, '66'), routeShield(ctx, 'i-40', '--info'), routeShield(ctx, '!', '--warn'))

    const notes = ctx.find(`#components .${ctx.cls('stack')}`)
    notes.before(
      shields,
      sign(ctx, 'Next exit — 12 mi', 'Route shields and guide signs are classes, not images.'),
      sign(ctx, 'Service area ahead', 'Blue informational sign.', '--info'),
      sign(ctx, 'Lonely road — no shoulder', 'Yellow warning sign.', '--warn'),
    )

    // Odometer above the token table.
    const odometer = document.createElement('p')
    odometer.className = ctx.cls('odometer')
    odometer.textContent = 'ODO 000 042 118'
    ctx.find('#readout-side').prepend(odometer)

    // Decorative road divider after the Readout panel.
    const road = document.createElement('hr')
    road.className = ctx.cls('road')
    road.setAttribute('role', 'presentation')
    ctx.find('#readout').after(road)
  },
}

mountShowcase(config)
