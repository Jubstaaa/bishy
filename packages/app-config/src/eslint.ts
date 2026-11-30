import { react } from '@jubstaa/config/eslint/react'
import { defineConfig } from 'eslint/config'

export function dashboardEslintConfig(
    tsconfigRootDir: string
): ReturnType<typeof defineConfig> {
    return defineConfig([
        ...react({ tsconfigRootDir }),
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
}
