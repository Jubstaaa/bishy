import { react } from '@jubstaa/config/eslint/react'
import { defineConfig } from 'eslint/config'

export function dashboardEslintConfig(
    tsconfigRootDir: string
): ReturnType<typeof defineConfig> {
    return defineConfig([
        ...react({ tsconfigRootDir }),
        { rules: { 'check-file/folder-naming-convention': 'off' } },
    ])
}
