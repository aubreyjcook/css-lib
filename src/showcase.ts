import { el } from '@/el'

/**
 * Shared showcase renderer for the demo pages.
 *
 * The three libraries expose the same structural classes with different
 * prefixes (asm-, ng-, hw-), so one builder renders the same component set
 * for every library. Each demo page imports only that library's stylesheet,
 * so the global element styles never collide.
 */

export interface ToggleLabels {
  /** Label shown on the toggle while the light theme is active. */
  onLight: string
  /** Label shown on the toggle while the dark theme is active. */
  onDark: string
}

export interface LibraryConfig {
  /** Class prefix: 'asm', 'ng', or 'hw'. */
  prefix: string
  /** Brand shown in the header bar. */
  name: string
  /** Version text shown next to the brand. */
  version: string
  /** One-line flavor sentence for the intro paragraph. */
  intro: string
  /** localStorage key for the pinned theme. */
  storageKey: string
  /** Toggle button labels per active theme. */
  toggleLabels: ToggleLabels
  /** Default dark palette, used to seed the live color pickers. */
  palette: { bg: string; fg: string; accent: string }
  /** Default light palette, shown in the token table. */
  lightPalette: { bg: string; fg: string; accent: string }
  /** The four callout lines in the Components panel. */
  notes: [string, string, string, string]
  /** Form field content. */
  form: {
    fieldLabel: string
    fieldValue: string
    selectOptions: [string, string, string]
    textareaValue: string
    rangeLabel: string
    checkLabel: string
    submitLabel: string
  }
  /** The three meter labels. */
  meters: [string, string, string]
  /** The quote under the page. */
  quote: string
  /** The details text in the Usage panel (mentions the library's font tokens). */
  usageDetail: string
  /** Library-specific extras: content and wiring. Runs before mounting. */
  customize?: (ctx: ShowcaseContext) => void
}

export interface ShowcaseContext {
  /** The built shell element, before it is mounted. */
  root: HTMLElement
  /** 'panel' -> 'asm-panel' */
  cls: (name: string) => string
  /** 'panel', 'note--ok' -> 'asm-panel asm-note--ok' */
  cn: (...names: string[]) => string
  /** 'bg' -> '--asm-bg' */
  token: (name: string) => string
  /** querySelector inside the shell; throws when the node is missing. */
  find: <T extends HTMLElement = HTMLElement>(selector: string) => T
}

export function mountShowcase(config: LibraryConfig): void {
  const app = document.querySelector<HTMLDivElement>('#app')
  if (!app) {
    throw new Error('Missing #app')
  }

  const cls = (name: string): string => `${config.prefix}-${name}`
  const cn = (...names: string[]): string => names.map(cls).join(' ')
  const token = (name: string): string => `--${config.prefix}-${name}`

  const meterValues = [72, 41, 88]

  /* ---------- sections ---------- */

  const buildTop = (): HTMLElement => {
    const toggle = el('button')
    toggle.id = 'theme-toggle'
    toggle.type = 'button'

    const back = el('a', { class: cls('btn'), text: 'All libraries' })
    back.href = '/'

    return el(
      'header',
      { class: cls('top') },
      el(
        'div',
        {},
        el('h1', { class: cls('brand'), text: config.name }),
        el('span', { class: cls('dim'), text: config.version }),
      ),
      back,
      toggle,
    )
  }

  const buildIntro = (): HTMLElement => {
    const intro = el('p', { text: config.intro })
    intro.id = 'intro'
    return intro
  }

  const buildNav = (): HTMLElement => {
    const items: [string, string][] = [
      ['#components', 'Components'],
      ['#entry', 'Entry'],
      ['#readout', 'Readout'],
      ['#palette', 'Palette'],
      ['#usage', 'Usage'],
    ]
    const nav = el('nav', { class: cls('nav') })
    nav.setAttribute('aria-label', 'Sections')
    for (const [href, label] of items) {
      const link = el('a', { text: label })
      link.href = href
      nav.append(link)
    }
    nav.firstElementChild?.setAttribute('aria-current', 'page')
    return nav
  }

  const buildComponents = (): HTMLElement => {
    const confirm = el('button', { class: cls('solid'), text: 'Confirm' })
    confirm.type = 'button'
    const cancel = el('button', { text: 'Cancel' })
    cancel.type = 'button'
    const locked = el('button', { text: 'Locked' })
    locked.type = 'button'
    locked.disabled = true

    const manual = el('a', { class: cls('btn'), text: 'Manual' })
    manual.href = '#usage'

    const actions = el('div', { class: cls('actions') }, confirm, cancel, locked, manual)

    const tags = el(
      'div',
      { class: cls('row') },
      el('span', { class: cls('tag'), text: 'Alpha' }),
      el('span', { class: cn('tag', 'tag--ok'), text: 'Nominal' }),
      el('span', { class: cn('tag', 'tag--warn'), text: 'Caution' }),
      el('span', { class: cn('tag', 'tag--danger'), text: 'Fault' }),
    )

    const noteModifiers = ['', '--ok', '--warn', '--danger']
    const notes = el(
      'div',
      { class: cls('stack') },
      ...config.notes.map((text, index) =>
        el('p', { class: cn('note', `note${noteModifiers[index]}`), text }),
      ),
    )

    const section = el('section', { class: cls('panel') }, el('h2', { text: 'Components' }))
    section.id = 'components'
    section.append(actions, tags, notes)
    return section
  }

  const labeledControl = (label: string, control: HTMLElement): HTMLElement =>
    el('label', { class: cls('field'), text: label }, control)

  const buildEntry = (): HTMLElement => {
    const form = el('form', { class: cls('stack') })
    form.id = 'entry-form'
    form.action = '#readout'

    const text = el('input')
    text.type = 'text'
    text.name = 'callsign'
    text.value = config.form.fieldValue
    text.autocomplete = 'off'

    const select = el('select')
    select.name = 'channel'
    for (const option of config.form.selectOptions) {
      select.append(el('option', { text: option }))
    }

    const textarea = el('textarea')
    textarea.name = 'log'
    textarea.value = config.form.textareaValue

    const range = el('input')
    range.type = 'range'
    range.name = 'gain'
    range.min = '0'
    range.max = '100'
    range.value = '64'

    const check = el('input')
    check.type = 'checkbox'
    check.id = 'entry-check'
    check.checked = true

    const checkLabel = el('label', { class: cls('check'), text: config.form.checkLabel })
    checkLabel.prepend(check)

    const submit = el('button', { class: cls('solid'), text: config.form.submitLabel })
    submit.type = 'submit'
    const reset = el('button', { text: 'Clear' })
    reset.type = 'reset'

    form.append(
      labeledControl(config.form.fieldLabel, text),
      labeledControl('Channel', select),
      labeledControl('Log', textarea),
      labeledControl(config.form.rangeLabel, range),
      checkLabel,
      el('div', { class: cls('actions') }, submit, reset),
    )

    const section = el('section', { class: cls('panel') }, el('h2', { text: 'Entry' }), form)
    section.id = 'entry'
    return section
  }

  const buildReadout = (): HTMLElement => {
    const meters = el('div', { class: cls('stack') })
    config.meters.forEach((label, index) => {
      const value = meterValues[index]

      const meter = el('div', { class: cls('meter') })
      meter.style.setProperty(token('value'), `${value}%`)
      meter.setAttribute('role', 'meter')
      meter.setAttribute('aria-label', label)
      meter.setAttribute('aria-valuemin', '0')
      meter.setAttribute('aria-valuemax', '100')
      meter.setAttribute('aria-valuenow', String(value))

      meters.append(
        el(
          'div',
          {},
          el('div', { class: cls('split') }, el('span', { text: label }), el('span', { text: String(value) })),
          meter,
        ),
      )
    })

    const progress = el('progress')
    progress.max = 100
    progress.value = 63
    progress.textContent = '63%'
    meters.append(labeledControl('Native meter', progress))

    const right = el('div', { class: cls('stack') })
    right.id = 'readout-side'

    const table = el(
      'table',
      {},
      el(
        'thead',
        {},
        el('tr', {}, el('th', { text: 'Token' }), el('th', { text: 'Dark' }), el('th', { text: 'Light' })),
      ),
      el(
        'tbody',
        {},
        el(
          'tr',
          {},
          el('td', {}, el('code', { text: token('bg') })),
          el('td', { text: config.palette.bg }),
          el('td', { text: config.lightPalette.bg }),
        ),
        el(
          'tr',
          {},
          el('td', {}, el('code', { text: token('fg') })),
          el('td', { text: config.palette.fg }),
          el('td', { text: config.lightPalette.fg }),
        ),
        el(
          'tr',
          {},
          el('td', {}, el('code', { text: token('accent') })),
          el('td', { text: config.palette.accent }),
          el('td', { text: config.lightPalette.accent }),
        ),
      ),
    )
    right.append(el('div', { class: cls('table-wrap') }, table))

    const grid = el('div', { class: cls('grid-2') }, meters, right)
    const section = el('section', { class: cls('panel') }, el('h2', { text: 'Readout' }), grid)
    section.id = 'readout'
    return section
  }

  const buildPalette = (): HTMLElement => {
    const colorPicker = (id: string, value: string): HTMLElement => {
      const input = el('input')
      input.type = 'color'
      input.id = id
      input.value = value
      return input
    }

    const section = el(
      'section',
      { class: cls('panel') },
      el('h2', { text: 'Palette' }),
      el('p', { class: cls('dim'), text: 'Live overrides on :root. Theme switch clears them.' }),
      el(
        'div',
        { class: cls('row') },
        labeledControl('Background', colorPicker('c-bg', config.palette.bg)),
        labeledControl('Foreground', colorPicker('c-fg', config.palette.fg)),
        labeledControl('Accent', colorPicker('c-accent', config.palette.accent)),
      ),
    )
    section.id = 'palette'
    return section
  }

  const buildUsage = (): HTMLElement => {
    const snippet = [
      '<link rel="stylesheet" href="style.css">',
      '',
      '<html data-theme="dark">',
      '<style>',
      '  :root {',
      `    ${token('bg')}: ${config.palette.bg};`,
      `    ${token('fg')}: ${config.palette.fg};`,
      `    ${token('accent')}: ${config.palette.accent};`,
      '  }',
      '</style>',
    ].join('\n')

    const details = el('details', {}, el('summary', { text: 'What you get' }), el('p', { text: config.usageDetail }))

    const section = el(
      'section',
      { class: cls('panel') },
      el('h2', { text: 'Usage' }),
      el('pre', {}, el('code', { text: snippet })),
      details,
    )
    section.id = 'usage'
    return section
  }

  /* ---------- mount ---------- */

  const root = el(
    'main',
    { class: cls('shell') },
    buildTop(),
    buildIntro(),
    buildNav(),
    el('div', { class: cls('grid-2') }, buildComponents(), buildEntry()),
    buildReadout(),
    buildPalette(),
    buildUsage(),
    el('blockquote', { text: config.quote }),
  )

  config.customize?.({
    root,
    cls,
    cn,
    token,
    find: <T extends HTMLElement = HTMLElement>(selector: string): T => {
      const node = root.querySelector<T>(selector)
      if (!node) {
        throw new Error(`Missing "${selector}" in showcase`)
      }
      return node
    },
  })

  app.replaceChildren(root)
  wireInteractive(config, token)
}

/* ---------- theme, palette, and form wiring ---------- */

function wireInteractive(config: LibraryConfig, token: (name: string) => string): void {
  const rootEl = document.documentElement

  const toggle = document.querySelector<HTMLButtonElement>('#theme-toggle')
  if (!toggle) {
    throw new Error('Missing #theme-toggle')
  }

  const picker = (id: string): HTMLInputElement => {
    const input = document.querySelector<HTMLInputElement>(`#${id}`)
    if (!input) {
      throw new Error(`Missing #${id}`)
    }
    return input
  }

  const pickerFields: Record<string, HTMLInputElement> = {
    [token('bg')]: picker('c-bg'),
    [token('fg')]: picker('c-fg'),
    [token('accent')]: picker('c-accent'),
  }

  const currentTheme = (): 'light' | 'dark' => {
    const pinned = rootEl.dataset.theme
    if (pinned === 'light' || pinned === 'dark') {
      return pinned
    }
    return window.matchMedia('(prefers-color-scheme: light)').matches ? 'light' : 'dark'
  }

  const toHex = (value: string): string => {
    const ctx = document.createElement('canvas').getContext('2d')
    if (!ctx) {
      return value
    }
    ctx.fillStyle = '#000000'
    ctx.fillStyle = value.trim()
    return ctx.fillStyle
  }

  const syncPickers = (): void => {
    for (const [name, input] of Object.entries(pickerFields)) {
      input.value = toHex(getComputedStyle(rootEl).getPropertyValue(name))
    }
    toggle.textContent =
      currentTheme() === 'light' ? config.toggleLabels.onLight : config.toggleLabels.onDark
  }

  try {
    const stored = localStorage.getItem(config.storageKey)
    if (stored === 'light' || stored === 'dark') {
      rootEl.dataset.theme = stored
    }
  } catch {
    /* file pages can block storage; the toggle still works */
  }

  toggle.addEventListener('click', () => {
    for (const name of Object.keys(pickerFields)) {
      rootEl.style.removeProperty(name)
    }
    const next = currentTheme() === 'light' ? 'dark' : 'light'
    rootEl.dataset.theme = next
    try {
      localStorage.setItem(config.storageKey, next)
    } catch {
      /* ignore */
    }
    syncPickers()
  })

  for (const [name, input] of Object.entries(pickerFields)) {
    input.addEventListener('input', () => {
      rootEl.style.setProperty(name, input.value)
    })
  }

  document.querySelector<HTMLFormElement>('#entry-form')?.addEventListener('submit', (event) => {
    event.preventDefault()
  })

  syncPickers()
}
