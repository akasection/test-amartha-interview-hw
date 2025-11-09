// @ts-check

import sqConfig from '@akasection/eslint-config-sq/dist/vue.mjs'
import { defineConfig } from 'eslint/config'

export default defineConfig([
  sqConfig,
  {
    ignores: ['node_modules/**', 'dist/**', '!.vite/**', 'auto-imports.d.ts', 'components.d.ts', '.vite-env.d.ts'],
  },
])
