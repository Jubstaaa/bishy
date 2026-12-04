import { library } from '@jubstaa/config/eslint/library'
import { defineConfig } from 'eslint/config'

export default defineConfig([
    ...library({ tsconfigRootDir: import.meta.dirname }),
    {
        files: ['src/components/**', 'src/hooks/**'],
        rules: {
            '@typescript-eslint/explicit-module-boundary-types': 'off',
            '@typescript-eslint/no-unnecessary-condition': 'off',
            '@typescript-eslint/no-unused-expressions': 'off',
            'max-lines': 'off',
            'unicorn/filename-case': ['error', { case: 'kebabCase' }],
        },
    },
])
