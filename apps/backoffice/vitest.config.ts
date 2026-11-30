import { defineConfig } from 'vitest/config'

export default defineConfig({
    resolve: { tsconfigPaths: true },
    test: {
        projects: [
            {
                extends: true,
                test: {
                    environment: 'node',
                    include: ['plugins/**/*.test.ts', 'src/**/*.test.ts'],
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
                    setupFiles: ['./vitest.setup.ts'],
                },
            },
        ],
    },
})
