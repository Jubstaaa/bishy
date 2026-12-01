import { configDefaults, defineConfig } from 'vitest/config'

const EXPORT_TESTS = 'src/**/*.export.test.ts'

export default defineConfig({
    resolve: { tsconfigPaths: true },
    test: {
        projects: [
            {
                extends: true,
                test: {
                    environment: 'node',
                    exclude: [...configDefaults.exclude, EXPORT_TESTS],
                    include: ['src/**/*.test.ts', '*.test.ts'],
                    name: 'node',
                },
            },
            {
                extends: true,
                test: {
                    environment: 'node',
                    hookTimeout: 60_000,
                    include: [EXPORT_TESTS],
                    name: 'export',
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
