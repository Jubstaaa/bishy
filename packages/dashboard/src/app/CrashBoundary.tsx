import type { ReactNode } from 'react'

import { Button } from '@bishy/ui/components/button'
import { AlertTriangle, RefreshCw01 } from '@untitledui/icons'
import { ErrorBoundary } from 'react-error-boundary'

import { EmptyState } from '../components/EmptyState'
import { t } from '../copy'

export function CrashBoundary({ children }: { children: ReactNode }) {
    return (
        <ErrorBoundary FallbackComponent={CrashPage}>{children}</ErrorBoundary>
    )
}

function CrashPage() {
    return (
        <div className="grid min-h-dvh place-items-center" role="alert">
            <EmptyState
                actions={
                    <Button
                        onClick={() => {
                            window.location.reload()
                        }}
                        type="button"
                        variant="outline">
                        <RefreshCw01 data-icon="inline-start" />
                        {t('errors.reload')}
                    </Button>
                }
                description={t('errors.crash')}
                icon={AlertTriangle}
                title={t('errors.crashTitle')}
            />
        </div>
    )
}
