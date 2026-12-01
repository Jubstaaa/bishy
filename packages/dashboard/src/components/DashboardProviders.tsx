import { Toaster } from '@bishy/ui/kit'
import { migrateLegacyTheme, useTheme } from '@bishy/ui/theme-preference'
import { type ReactNode, useEffect } from 'react'
import { I18nProvider, RouterProvider } from 'react-aria-components'
import { useHref, useNavigate } from 'react-router'

import { t } from '../copy'
import { OfflineBanner } from './OfflineBanner'

export function DashboardProviders({ children }: { children: ReactNode }) {
    const theme = useTheme()
    const navigate = useNavigate()
    useEffect(migrateLegacyTheme, [])
    return (
        <I18nProvider locale="tr-TR">
            <RouterProvider
                navigate={(to, options) => {
                    void navigate(to, options)
                }}
                useHref={useHref}>
                <OfflineBanner />
                {children}
                <Toaster
                    label={t('dashboard.kit.notifications')}
                    theme={theme}
                />
            </RouterProvider>
        </I18nProvider>
    )
}
