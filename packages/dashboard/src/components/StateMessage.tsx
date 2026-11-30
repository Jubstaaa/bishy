import { Button, EmptyState } from '@heroui/react'
import { RefreshCw } from 'lucide-react'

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
    const title =
        empty?.title ??
        t(isError ? 'dashboard.table.error' : 'dashboard.table.empty')
    const hint =
        empty?.hint ??
        t(isError ? 'dashboard.table.errorHint' : 'dashboard.table.emptyHint')
    return (
        <EmptyState className="flex w-full flex-col items-center gap-2 py-10 text-center">
            <p className="font-medium" role={isError ? 'alert' : 'status'}>
                {isError ? t('dashboard.table.error') : title}
            </p>
            <p className="text-sm text-muted">
                {isError ? t('dashboard.table.errorHint') : hint}
            </p>
            {isError ? (
                <Button onPress={onRetry} variant="secondary">
                    <RefreshCw size={16} />
                    {t('dashboard.table.retry')}
                </Button>
            ) : null}
        </EmptyState>
    )
}
