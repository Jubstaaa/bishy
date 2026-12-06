import { library } from '@jubstaa/config/eslint/library'
import { defineConfig, globalIgnores } from 'eslint/config'

export default defineConfig([
    globalIgnores(['src/generated', 'src/generated-shell']),
    ...library({ tsconfigRootDir: import.meta.dirname }),
])
