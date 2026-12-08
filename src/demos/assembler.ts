import '../../assembler-css/v0_01/style.css'
import { mountShowcase } from '@/showcase'
import type { LibraryConfig } from '@/showcase'

const config: LibraryConfig = {
  prefix: 'asm',
  name: 'Assembler',
  version: 'v0.01 alpha',
  intro: 'Terminal interface for hard-edged screens. Amber by default, any palette you set.',
  storageKey: 'asm-theme',
  toggleLabels: { onLight: 'Dark mode', onDark: 'Light mode' },
  palette: { bg: '#110e09', fg: '#f3e6c5', accent: '#ffb347' },
  lightPalette: { bg: '#f3eee4', fg: '#1b140c', accent: '#6b2e00' },
  notes: [
    'Link the stylesheet. Semantic tags pick up the terminal chrome.',
    'System light and dark are both wired. Set data-theme to pin one.',
    'Override --asm-bg, --asm-fg, and --asm-accent to recolor.',
    'Radius stays at zero. Shadows are hard steps, not blur.',
  ],
  form: {
    fieldLabel: 'Callsign',
    fieldValue: 'PIP-04',
    selectOptions: ['Amber', 'Phosphor', 'Ice'],
    textareaValue: 'Hard edges. Configurable color.',
    rangeLabel: 'Gain',
    checkLabel: 'Scanlines',
    submitLabel: 'Write',
  },
  meters: ['Integrity', 'Signal', 'Load'],
  quote: 'v0.01 is the first alpha. Color is the configuration surface. Light and dark ship together.',
  usageDetail:
    'One file. Buttons, fields, tables, and type pick up the chrome on their own. Panels, meters, tags, and notes are classes. Point --asm-font and --asm-display at any face. Omit the webfonts and the stack falls back to the system mono.',
  customize: (ctx) => {
    // Blinking terminal caret in the intro line.
    const caret = document.createElement('span')
    caret.className = `${ctx.cls('caret')} ${ctx.cls('dim')}`
    caret.textContent = 'ready'
    ctx.find('#intro').append(' ', caret)

    // The "Scanlines" checkbox in the Entry form toggles the overlay.
    const scan = ctx.find<HTMLInputElement>('#entry-check')
    const scanlines = (): void => {
      if (scan.checked) {
        document.documentElement.style.removeProperty(ctx.token('scan-image'))
      } else {
        document.documentElement.style.setProperty(ctx.token('scan-image'), 'none')
      }
    }
    scan.addEventListener('change', scanlines)
    scanlines()
  },
}

mountShowcase(config)
