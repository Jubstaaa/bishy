import { library } from '@jubstaa/config/eslint/library'
import { defineConfig } from 'eslint/config'

export default defineConfig([
    ...library({
        generated: ['src/components/**', 'src/hooks/**'],
        tsconfigRootDir: import.meta.dirname,
    }),
])
