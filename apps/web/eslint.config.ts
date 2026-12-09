import { next } from '@jubstaa/config/eslint/next'
import { defineConfig, globalIgnores } from 'eslint/config'

export default defineConfig([
    globalIgnores(['out', '.wrangler']),
    ...next({
        tailwindEntry: 'src/app/globals.css',
        tsconfigRootDir: import.meta.dirname,
    }),
    {
        files: ['src/features/story/iphone-frame.tsx'],
        rules: {
            'better-tailwindcss/no-unknown-classes': [
                'error',
                { ignore: ['^device(-[a-z0-9-]+)?$'] },
            ],
        },
    },
])
