import { Toast } from '@heroui/react'
import { type ReactNode, useLayoutEffect } from 'react'
import { I18nProvider } from 'react-aria-components'

import { useTheme } from './theme'

const LOCALE = 'tr-TR'

export function DashboardProviders({ children }: { children: ReactNode }) {
    const theme = useTheme()
    useLayoutEffect(() => {
        const root = document.documentElement
        root.classList.toggle('dark', theme === 'dark')
        root.classList.toggle('light', theme === 'light')
        root.dataset.theme = theme
        root.style.colorScheme = theme
    }, [theme])
    return (
        <I18nProvider locale={LOCALE}>
            {children}
            <Toast.Provider />
        </I18nProvider>
    )
}
