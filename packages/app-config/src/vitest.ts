import { fileURLToPath } from 'node:url'
import { defineConfig } from 'vitest/config'

export const dashboardVitestConfig = defineConfig({
    resolve: { tsconfigPaths: true },
    test: {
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
                            new URL('./vitestSetup.ts', import.meta.url)
                        ),
                    ],
                    testTimeout: 20_000,
                },
            },
        ],
    },
})
