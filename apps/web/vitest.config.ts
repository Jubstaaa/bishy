import { defineConfig } from 'vitest/config'

export default defineConfig({
    resolve: { tsconfigPaths: true },
    test: {
        projects: [
            {
                extends: true,
                test: {
                    environment: 'node',
                    include: ['src/**/*.test.ts', '*.test.ts'],
                    name: 'node',
                },
            },
            {
                extends: true,
                test: {
                    environment: 'happy-dom',
                    include: ['src/**/*.test.tsx'],
                    name: 'dom',
                    setupFiles: ['vitest.setup.ts'],
                    testTimeout: 20_000,
                },
            },
        ],
    },
})
