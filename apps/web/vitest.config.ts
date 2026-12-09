import { configDefaults, defineConfig } from 'vitest/config'

const EXPORT_TESTS = 'src/**/*.export.test.ts'

export default defineConfig({
    resolve: { tsconfigPaths: true },
    test: {
        coverage: {
            enabled: true,
            exclude: [
                'src/features/scene/card-faces.ts',
                'src/features/scene/card-scene.tsx',
                'src/features/story/flying-props.tsx',
                'src/features/story/phone-model.tsx',
                'src/features/story/phone-scene.tsx',
            ],
            include: ['src/**'],
            provider: 'v8',
            reporter: ['text-summary'],
            thresholds: {
                branches: 75,
                functions: 75,
                lines: 75,
                statements: 75,
            },
        },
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
