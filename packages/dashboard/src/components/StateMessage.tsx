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

import { t } from '../copy'

export interface EmptyCopy {
    hint: string
    title: string
}

export function StateMessage({
    empty,
    isError,
    onRetry,
}: {
    empty?: EmptyCopy
    isError: boolean
    onRetry: () => void
}) {
    const Icon = isError ? TriangleAlert : Inbox
    const title = isError
        ? t('dashboard.table.error')
        : (empty?.title ?? t('dashboard.table.empty'))
    const hint = isError
        ? t('dashboard.table.errorHint')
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
            {isError ? (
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
