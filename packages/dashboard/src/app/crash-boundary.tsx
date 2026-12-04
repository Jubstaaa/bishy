import type { ReactNode } from 'react'

import { Button } from '@bishy/ui/components/button'
import { RefreshCw, TriangleAlert } from 'lucide-react'
import { ErrorBoundary } from 'react-error-boundary'

import { EmptyState } from '../components/empty-state'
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
                        <RefreshCw data-icon="inline-start" />
                        {t('errors.reload')}
                    </Button>
                }
                description={t('errors.crash')}
                icon={TriangleAlert}
                title={t('errors.crashTitle')}
            />
        </div>
    )
}
