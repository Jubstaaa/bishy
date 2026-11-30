import optimizeLocales from '@react-aria/optimize-locales-plugin'
import tailwindcss from '@tailwindcss/vite'
import react from '@vitejs/plugin-react'
import { defineConfig, loadEnv, type UserConfigFnObject } from 'vite'

import { securityHeaders } from './headers.ts'

const chunkGroups = [
    ['vendor-react', /node_modules[\\/](react|react-dom|scheduler)[\\/]/],
    ['vendor-router', /node_modules[\\/](react-router|@refinedev)[\\/]/],
    ['vendor-data', /node_modules[\\/](@tanstack|zod)[\\/]/],
    ['vendor-forms', /node_modules[\\/](react-hook-form|@hookform)[\\/]/],
    [
        'vendor-ui',
        /node_modules[\\/](@radix-ui|radix-ui|lucide-react|sonner|react-aria[^\\/]*|@react-aria|@react-stately|@internationalized)[\\/]/,
    ],
] as const

export function dashboardViteConfig({
    port,
    root,
}: {
    port: number
    root: string
}): UserConfigFnObject {
    return defineConfig(({ mode }) => {
        const { VITE_API_URL: apiUrl = '' } = loadEnv(mode, root)
        return {
            build: {
                rolldownOptions: {
                    output: {
                        codeSplitting: {
                            groups: chunkGroups.map(([name, test], index) => ({
                                name,
                                priority: chunkGroups.length - index,
                                test,
                            })),
                        },
                    },
                },
            },
            plugins: [
                react(),
                tailwindcss(),
                {
                    ...optimizeLocales.vite({ locales: ['tr-TR'] }),
                    enforce: 'pre',
                },
                securityHeaders(apiUrl),
            ],
            resolve: { tsconfigPaths: true },
            server: { port },
        }
    })
}
