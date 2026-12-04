import { fileURLToPath } from 'node:url'
import { defineConfig } from 'vitest/config'

export const dashboardVitestConfig = defineConfig({
    resolve: { tsconfigPaths: true },
    test: {
        coverage: {
            enabled: true,
            include: ['src/**'],
            provider: 'v8',
            reporter: ['text-summary'],
            thresholds: {
                branches: 60,
                functions: 80,
                lines: 85,
                statements: 85,
            },
        },
        globals: true,
        projects: [
            {
                extends: true,
                test: {
                    environment: 'node',
                    include: ['src/**/*.test.ts'],
                    name: 'node',
                },
            },
            {
                extends: true,
                test: {
                    environment: 'happy-dom',
                    environmentOptions: {
                        happyDOM: { url: 'http://localhost:3000' },
                    },
                    include: ['src/**/*.test.tsx'],
                    name: 'dom',
                    server: { deps: { inline: [/@refinedev/] } },
                    setupFiles: [
                        fileURLToPath(
                            new URL('./vitest-setup.ts', import.meta.url)
                        ),
                    ],
                    testTimeout: 20_000,
                },
            },
        ],
    },
})
