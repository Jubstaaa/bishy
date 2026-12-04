import type { ReactNode } from 'react'

import { Toaster } from '@bishy/ui/components/sonner'
import { TooltipProvider } from '@bishy/ui/components/tooltip'

import { t } from '../copy'
import { OfflineBanner } from './offline-banner'

export function DashboardProviders({ children }: { children: ReactNode }) {
    return (
        <TooltipProvider>
            <OfflineBanner />
            {children}
            <Toaster containerAriaLabel={t('dashboard.kit.notifications')} />
        </TooltipProvider>
    )
}
