import { type ComponentType, StrictMode } from 'react'
import { createRoot } from 'react-dom/client'
import { z } from 'zod'

import { reloadOnceOnPreloadError } from './chunkReload'
import { CrashBoundary } from './CrashBoundary'

const envSchema = z.object({ VITE_API_URL: z.url() })

export function mountDashboard<TServices extends object>({
    App,
    createServices,
    env,
}: {
    App: ComponentType<{ services: TServices }>
    createServices: (apiUrl: string) => TServices
    env: unknown
}): void {
    z.config(z.locales.tr())
    window.addEventListener('vite:preloadError', reloadOnceOnPreloadError())
    const root = document.getElementById('root')
    if (!root) throw new Error('Missing #root element')
    const { VITE_API_URL: apiUrl } = envSchema.parse(env)
    createRoot(root).render(
        <StrictMode>
            <CrashBoundary>
                <App services={createServices(apiUrl)} />
            </CrashBoundary>
        </StrictMode>
    )
}
