import { next } from '@jubstaa/config/eslint/next'
import { defineConfig, globalIgnores } from 'eslint/config'

export default defineConfig([
    globalIgnores(['out', '.wrangler']),
    ...next({
        tailwindEntry: 'src/app/globals.css',
        tsconfigRootDir: import.meta.dirname,
    }),
])
