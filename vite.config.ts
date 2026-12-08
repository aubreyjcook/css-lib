import { fileURLToPath, URL } from 'node:url'
import { defineConfig } from 'vite'

// One HTML entry per page: the hub plus one demo page per CSS library.
const pages: Record<string, string> = {
  index: 'index.html',
  assembler: 'assembler.html',
  nightingale: 'nightingale.html',
  highway: 'highway.html',
  starlight: 'starlight.html',
}

export default defineConfig({
  resolve: {
    alias: {
      '@': fileURLToPath(new URL('./src', import.meta.url)),
    },
  },
  server: {
    port: 5173,
  },
  build: {
    rollupOptions: {
      input: Object.fromEntries(
        Object.entries(pages).map(([name, file]) => [
          name,
          fileURLToPath(new URL(`./${file}`, import.meta.url)),
        ]),
      ),
    },
  },
})
