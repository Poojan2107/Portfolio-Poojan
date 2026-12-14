import { defineConfig } from 'vite'
import react from '@vitejs/plugin-react'

// https://vite.dev/config/
export default defineConfig({
  plugins: [react()],
  base: "/",
  build: {
    // Tech logos are served as files, not inlined into the JS: they repeat across the page, and the
    // prerendered HTML must point at real URLs.
    assetsInlineLimit: (file) => (file.includes('/assets/logos/') ? false : undefined),
  },
})
