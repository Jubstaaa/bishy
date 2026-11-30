import { securityHeaders } from '@bishy/edge'
import tailwindcss from '@tailwindcss/vite'
import react from '@vitejs/plugin-react'
import { defineConfig, loadEnv } from 'vite'

export default defineConfig(({ mode }) => {
    const { VITE_API_URL: apiUrl = '' } = loadEnv(mode, import.meta.dirname)
    return {
        plugins: [react(), tailwindcss(), securityHeaders(apiUrl)],
        resolve: { tsconfigPaths: true },
        server: { port: 5174 },
    }
})
