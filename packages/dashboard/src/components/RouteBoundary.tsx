import { Spinner } from '@bishy/ui/components/spinner'
import { type ReactNode, Suspense } from 'react'
import { ErrorBoundary, type FallbackProps } from 'react-error-boundary'
import { useLocation } from 'react-router'

import { isChunkError } from '../app/chunkReload'
import { t } from '../copy'
import { StateMessage } from './StateMessage'

export function RouteBoundary({ children }: { children: ReactNode }) {
    const { pathname } = useLocation()
    return (
        <ErrorBoundary FallbackComponent={RouteError} resetKeys={[pathname]}>
            <Suspense fallback={<RouteFallback />}>{children}</Suspense>
        </ErrorBoundary>
    )
}

function RouteError({ error, resetErrorBoundary }: FallbackProps) {
    return (
        <StateMessage
            isError
            onRetry={() => {
                if (isChunkError(error)) window.location.reload()
                else resetErrorBoundary()
            }}
        />
    )
}

function RouteFallback() {
    return (
        <div className="flex justify-center py-16">
            <Spinner
                aria-label={t('dashboard.route.loading')}
                className="size-6"
            />
        </div>
    )
}
