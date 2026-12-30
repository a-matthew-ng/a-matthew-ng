import vue from '@vitejs/plugin-vue'
import { defineConfig } from 'vite'

export default defineConfig({
  // GitHub Pages project-site base path.
  base: '/a-matthew-ng/',
  plugins: [vue()],
})
