import type { ReactNode } from 'react'

import { Toaster } from '@bishy/ui/kit'
import { I18nProvider, RouterProvider } from 'react-aria-components'
import { useHref, useNavigate } from 'react-router'

import { t } from '../copy'
import { OfflineBanner } from './OfflineBanner'

export function DashboardProviders({ children }: { children: ReactNode }) {
    const navigate = useNavigate()
    return (
        <I18nProvider locale="tr-TR">
            <RouterProvider
                navigate={(to, options) => {
                    void navigate(to, options)
                }}
                useHref={useHref}>
                <OfflineBanner />
                {children}
                <Toaster label={t('dashboard.kit.notifications')} />
            </RouterProvider>
        </I18nProvider>
    )
}
