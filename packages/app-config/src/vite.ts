import tailwindcss from '@tailwindcss/vite'
import react from '@vitejs/plugin-react'
import { defineConfig, loadEnv, type UserConfigFnObject } from 'vite'

import { securityHeaders } from './headers.ts'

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
            plugins: [react(), tailwindcss(), securityHeaders(apiUrl)],
            resolve: { tsconfigPaths: true },
            server: { port },
        }
    })
}
