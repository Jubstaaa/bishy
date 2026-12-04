import optimizeLocales from '@react-aria/optimize-locales-plugin'
import tailwindcss from '@tailwindcss/vite'
import react from '@vitejs/plugin-react'
import {
    defineConfig,
    loadEnv,
    type Plugin,
    type UserConfigFnObject,
} from 'vite'

import { securityHeaders } from './headers.ts'

const chunkGroups = [
    ['vendor-react', /node_modules[\\/](react|react-dom|scheduler)[\\/]/],
    ['vendor-router', /node_modules[\\/](react-router|@refinedev)[\\/]/],
    [
        'vendor-data',
        /node_modules[\\/](@tanstack|zod)[\\/]|dashboard[\\/]src[\\/]jitless\.ts$/,
    ],
    ['vendor-forms', /node_modules[\\/](react-hook-form|@hookform)[\\/]/],
    ['vendor-ui', /node_modules[\\/](sonner)[\\/]/],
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
        const build = process.env.GITHUB_SHA ?? new Date().toISOString()
        process.env.VITE_BUILD_ID = build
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
                buildVersion(build),
            ],
            resolve: { tsconfigPaths: true },
            server: { port },
        }
    })
}

function buildVersion(build: string): Plugin {
    return {
        apply: 'build',
        generateBundle() {
            this.emitFile({
                fileName: 'version.json',
                source: JSON.stringify({ build }),
                type: 'asset',
            })
        },
        name: 'bishy-build-version',
    }
}
