import { next } from '@jubstaa/config/eslint/next'
import { defineConfig, globalIgnores } from 'eslint/config'

export default defineConfig([
    globalIgnores(['out', '.wrangler']),
    ...next({
        tailwindEntry: 'src/app/globals.css',
        tsconfigRootDir: import.meta.dirname,
    }),
    {
        files: ['src/components/magicui/**'],
        rules: {
            '@typescript-eslint/array-type': 'off',
            '@typescript-eslint/explicit-module-boundary-types': 'off',
            '@typescript-eslint/no-confusing-void-expression': 'off',
            '@typescript-eslint/no-non-null-assertion': 'off',
            '@typescript-eslint/no-unnecessary-condition': 'off',
            '@typescript-eslint/prefer-optional-chain': 'off',
            'max-lines-per-function': 'off',
            'react-hooks/set-state-in-effect': 'off',
            'unicorn/filename-case': ['error', { case: 'kebabCase' }],
        },
    },
])
