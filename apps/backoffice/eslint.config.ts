import { react } from '@jubstaa/config/eslint/react'
import { defineConfig } from 'eslint/config'

export default defineConfig([
    ...react({ tsconfigRootDir: import.meta.dirname }),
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
