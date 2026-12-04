import { type ComponentType, StrictMode } from 'react'
import { createRoot } from 'react-dom/client'
import { z } from 'zod'

import { t } from '../copy'
import { notify } from '../notify'
import { reloadOnceOnPreloadError } from './chunk-reload'
import { CrashBoundary } from './crash-boundary'
import { announceNewVersion } from './new-version'
import { configureZod } from './zod-locale'

const envSchema = z.object({
    VITE_API_URL: z.url(),
    VITE_BUILD_ID: z.string().optional(),
})

export function mountDashboard<TServices extends object>({
    announceNewVersions = false,
    App,
    createServices,
    env,
}: {
    announceNewVersions?: boolean
    App: ComponentType<{ services: TServices }>
    createServices: (apiUrl: string) => TServices
    env: unknown
}): void {
    configureZod()
    window.addEventListener('vite:preloadError', reloadOnceOnPreloadError())
    const root = document.getElementById('root')
    if (!root) throw new Error('Missing #root element')
    const { VITE_API_URL: apiUrl, VITE_BUILD_ID: build } = envSchema.parse(env)
    if (announceNewVersions && build)
        announceNewVersion({
            current: build,
            onNewVersion: () => {
                notify({
                    action: {
                        label: t('dashboard.newVersion.reload'),
                        onClick: () => {
                            window.location.reload()
                        },
                    },
                    key: 'new-version',
                    message: t('dashboard.newVersion.message'),
                    type: 'progress',
                })
            },
        })
    createRoot(root).render(
        <StrictMode>
            <CrashBoundary>
                <App services={createServices(apiUrl)} />
            </CrashBoundary>
        </StrictMode>
    )
}
