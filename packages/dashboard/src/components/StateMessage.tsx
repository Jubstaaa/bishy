import { Button } from '@bishy/ui/components/button'
import {
    Empty,
    EmptyContent,
    EmptyDescription,
    EmptyHeader,
    EmptyMedia,
    EmptyTitle,
} from '@bishy/ui/components/empty'
import { Inbox, RefreshCw, TriangleAlert } from 'lucide-react'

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
    const Icon = isError ? TriangleAlert : Inbox
    const failure = describeError(error)
    const title = isError
        ? failure.title
        : (empty?.title ?? t('dashboard.table.empty'))
    const hint = isError
        ? failure.hint
        : (empty?.hint ?? t('dashboard.table.emptyHint'))
    return (
        <Empty className="py-10" role={isError ? 'alert' : 'status'}>
            <EmptyHeader>
                <EmptyMedia variant="icon">
                    <Icon />
                </EmptyMedia>
                <EmptyTitle>{title}</EmptyTitle>
                <EmptyDescription>{hint}</EmptyDescription>
            </EmptyHeader>
            {isError && failure.canRetry ? (
                <EmptyContent>
                    <Button onClick={onRetry} variant="outline">
                        <RefreshCw />
                        {t('dashboard.table.retry')}
                    </Button>
                </EmptyContent>
            ) : null}
        </Empty>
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
