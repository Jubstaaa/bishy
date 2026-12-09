import type { ReactNode } from 'react'

import { Toaster } from '@bishy/ui/components/sonner'
import { TooltipProvider } from '@bishy/ui/components/tooltip'
import { ThemeProvider } from 'next-themes'

import { t } from '../copy'
import { OfflineBanner } from './offline-banner'

export function DashboardProviders({ children }: { children: ReactNode }) {
    return (
        <ThemeProvider
            attribute="class"
            disableTransitionOnChange
            scriptProps={{ type: 'application/json' }}>
            <TooltipProvider>
                <OfflineBanner />
                {children}
                <Toaster
                    containerAriaLabel={t('dashboard.kit.notifications')}
                />
            </TooltipProvider>
        </ThemeProvider>
    )
}
