import { next } from '@jubstaa/config/eslint/next'
import { defineConfig, globalIgnores } from 'eslint/config'

export default defineConfig([
    globalIgnores(['.open-next', 'cloudflare-env.d.ts']),
    ...next({
        tailwindEntry: 'src/app/globals.css',
        tsconfigRootDir: import.meta.dirname,
    }),
    {
        rules: {
            'no-restricted-imports': [
                'error',
                {
                    patterns: [
                        {
                            group: ['../../**'],
                            message:
                                'Import through the @/ alias instead of climbing two or more folders.',
                        },
                    ],
                },
            ],
        },
    },
])
