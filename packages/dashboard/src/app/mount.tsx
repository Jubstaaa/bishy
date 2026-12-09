import { storedLocale } from '@bishy/i18n'
import { type ComponentType, StrictMode } from 'react'
import { createRoot } from 'react-dom/client'
import { z } from 'zod'

import { t } from '../copy'
import { notify } from '../notify'
import { reloadOnceOnPreloadError } from './chunk-reload'
import { CrashBoundary } from './crash-boundary'
import { configureZod } from './zod-locale'

const NEW_VERSION_EVENT = 'plugin_web_update_notice'

const envSchema = z.object({
    VITE_API_URL: z.url(),
})

export function mountDashboard<TServices extends object>({
    App,
    createServices,
    env,
}: {
    App: ComponentType<{ services: TServices }>
    createServices: (apiUrl: string) => TServices
    env: unknown
}): void {
    document.documentElement.lang = storedLocale()
    configureZod()
    window.addEventListener('vite:preloadError', reloadOnceOnPreloadError())
    const root = document.getElementById('root')
    if (!root) throw new Error('Missing #root element')
    const { VITE_API_URL: apiUrl } = envSchema.parse(env)
    document.body.addEventListener(NEW_VERSION_EVENT, () => {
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
    })
    createRoot(root).render(
        <StrictMode>
            <CrashBoundary>
                <App services={createServices(apiUrl)} />
            </CrashBoundary>
        </StrictMode>
    )
}
