import vue from '@vitejs/plugin-vue'
import autoImport from 'unplugin-auto-import/vite'
import {
  ElementPlusResolver, // Check the full list of libraries in the docs
} from 'unplugin-vue-components/resolvers'
import components from 'unplugin-vue-components/vite'
import { defineConfig } from 'vite'


// https://vite.dev/config/
export default defineConfig({
  server: {
    port: 4000,
  },
  plugins: [
    vue(),
    autoImport({
      imports: [
        'vue',
        'vue-router',
        '@vueuse/core',
        {
          ofetch: ['$fetch'],
        },
      ],
      dts: true,
      vueTemplate: true,
    },
  ),
    components({
      resolvers: [ElementPlusResolver()],
    }),
  ],
})
