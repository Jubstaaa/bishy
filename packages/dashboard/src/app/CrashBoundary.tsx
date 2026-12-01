import type { ReactNode } from 'react'

import { Button, EmptyState } from '@bishy/ui/kit'
import { AlertTriangle, RefreshCw01 } from '@untitledui/icons'
import { ErrorBoundary } from 'react-error-boundary'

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
                        color="secondary"
                        iconLeading={RefreshCw01}
                        onClick={() => {
                            window.location.reload()
                        }}>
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
