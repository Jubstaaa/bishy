import { Toaster } from '@bishy/ui/components/sonner'
import { TooltipProvider } from '@bishy/ui/components/tooltip'
import { type ReactNode, useLayoutEffect } from 'react'

import { OfflineBanner } from './OfflineBanner'
import { useTheme } from './theme'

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
        <TooltipProvider>
            <OfflineBanner />
            {children}
            <Toaster closeButton={false} richColors theme={theme} />
        </TooltipProvider>
    )
}
