import { Spinner } from '@bishy/ui/components/spinner'
import { type ReactNode, Suspense } from 'react'
import { ErrorBoundary, type FallbackProps } from 'react-error-boundary'
import { useLocation } from 'react-router'

import { isChunkError } from '../app/chunk-reload'
import { t } from '../copy'
import { UserFacingError } from '../errors/user-facing-error'
import { LinkButton } from './link-button'
import { StateMessage } from './state-message'

export function RouteBoundary({ children }: { children: ReactNode }) {
    const { pathname } = useLocation()
    return (
        <ErrorBoundary FallbackComponent={RouteError} resetKeys={[pathname]}>
            <Suspense fallback={<RouteFallback />}>{children}</Suspense>
        </ErrorBoundary>
    )
}

function RouteError({ error, resetErrorBoundary }: FallbackProps) {
    const chunkFailure = isChunkError(error)
    return (
        <div className="flex flex-col items-center gap-2">
            <StateMessage
                error={
                    chunkFailure
                        ? new UserFacingError(t('errors.chunk'))
                        : error
                }
                isError
                onRetry={() => {
                    if (chunkFailure) window.location.reload()
                    else resetErrorBoundary()
                }}
            />
            <LinkButton to="/" variant="ghost">
                {t('errors.home')}
            </LinkButton>
        </div>
    )
}

function RouteFallback() {
    return (
        <div className="flex justify-center py-16">
            <Spinner
                aria-label={t('dashboard.route.loading')}
                className="size-6 text-muted-foreground"
            />
        </div>
    )
}
