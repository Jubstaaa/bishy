import { node } from '@jubstaa/config/eslint/node'
import { defineConfig, globalIgnores } from 'eslint/config'

export default defineConfig([
    globalIgnores(['apps', 'packages']),
    ...node({ tsconfigRootDir: import.meta.dirname }),
])
