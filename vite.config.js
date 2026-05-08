import { defineConfig } from 'vite'
import vue from '@vitejs/plugin-vue'
import { tmpdir } from 'node:os'
import { join } from 'node:path'

// https://vite.dev/config/
export default defineConfig({
  plugins: [vue()],
  cacheDir: join(tmpdir(), 'clinic_vue-vite-cache'),
})
