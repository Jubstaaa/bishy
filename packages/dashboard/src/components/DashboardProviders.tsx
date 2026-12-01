import { Toaster } from '@bishy/ui/kit'
import { type ReactNode, useLayoutEffect } from 'react'
import { I18nProvider, RouterProvider } from 'react-aria-components'
import { useHref, useNavigate } from 'react-router'

import { t } from '../copy'
import { OfflineBanner } from './OfflineBanner'
import { useTheme } from './theme'

export function DashboardProviders({ children }: { children: ReactNode }) {
    const theme = useTheme()
    const navigate = useNavigate()
    useLayoutEffect(() => {
        const root = document.documentElement
        root.classList.toggle('dark', theme === 'dark')
        root.classList.toggle('light', theme === 'light')
        root.dataset.theme = theme
        root.style.colorScheme = theme
    }, [theme])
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
