import { Button } from '@bishy/ui/components/button'
import { EmptyState } from '@bishy/ui/kit'
import { AlertTriangle, Inbox01, RefreshCw01 } from '@untitledui/icons'

import type { AppErrorKind } from '../errors/appError'

import { t } from '../copy'
import { classifyError } from '../errors/classifyError'

export interface EmptyCopy {
    hint: string
    title: string
}

const NO_RETRY_KINDS: ReadonlySet<AppErrorKind> = new Set([
    'forbidden',
    'notFound',
])

export function StateMessage({
    empty,
    error,
    isError,
    onRetry,
}: {
    empty?: EmptyCopy
    error?: unknown
    isError: boolean
    onRetry: () => void
}) {
    const failure = describeError(error)
    const title = isError
        ? failure.title
        : (empty?.title ?? t('dashboard.table.empty'))
    const hint = isError
        ? failure.hint
        : (empty?.hint ?? t('dashboard.table.emptyHint'))
    return (
        <div role={isError ? 'alert' : 'status'}>
            <EmptyState
                actions={
                    isError && failure.canRetry ? (
                        <Button
                            onClick={onRetry}
                            type="button"
                            variant="outline">
                            <RefreshCw01 data-icon="inline-start" />
                            {t('dashboard.table.retry')}
                        </Button>
                    ) : undefined
                }
                className="py-10"
                description={hint}
                icon={isError ? AlertTriangle : Inbox01}
                title={title}
            />
        </div>
    )
}

function describeError(error: unknown) {
    const appError = error === undefined ? undefined : classifyError(error)
    const kind = appError?.kind ?? 'unknown'
    return {
        canRetry: !NO_RETRY_KINDS.has(kind),
        hint: appError?.message ?? t('dashboard.table.errorHint'),
        title:
            kind === 'forbidden'
                ? t('dashboard.forbidden.title')
                : t('dashboard.table.error'),
    }
}
