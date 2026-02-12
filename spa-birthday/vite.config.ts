import { defineConfig } from 'vite'
import vue from '@vitejs/plugin-vue'
import vitePluginSingleSpa from 'vite-plugin-single-spa'

// https://vite.dev/config/
export default defineConfig({
  build: {
    target: 'esnext',
    minify: false,
    rollupOptions: {
      output: {
        format: 'system'
      }
    }
  },
  plugins: [
    vue(),
    vitePluginSingleSpa({
      type: "mife",
      serverPort: 4101,
      spaEntryPoints: "src/main.ts"
    })
  ],
})
