import { webUpdateNotice } from '@plugin-web-update-notification/vite'
import tailwindcss from '@tailwindcss/vite'
import react from '@vitejs/plugin-react'
import { join } from 'node:path'
import { defineConfig, loadEnv, type UserConfigFnObject } from 'vite'

import { type AppCapabilities, securityHeaders } from './headers.ts'

const UPDATE_CHECK_INTERVAL_MS = 5 * 60 * 1000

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
    capabilities = {},
    port,
    root,
}: {
    capabilities?: AppCapabilities
    port: number
    root: string
}): UserConfigFnObject {
    return defineConfig(({ mode }) => {
        const { VITE_API_URL: apiUrl = '' } = loadEnv(mode, root)
        const build = process.env.GITHUB_SHA ?? new Date().toISOString()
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
                securityHeaders(apiUrl, capabilities),
                webUpdateNotice({
                    checkInterval: UPDATE_CHECK_INTERVAL_MS,
                    customVersion: build,
                    hiddenDefaultNotification: true,
                    logVersion: false,
                    versionType: 'custom',
                }),
            ],
            publicDir: join(import.meta.dirname, '..', 'public'),
            resolve: { tsconfigPaths: true },
            server: { host: process.env.VITE_HOST ?? 'localhost', port },
        }
    })
}
