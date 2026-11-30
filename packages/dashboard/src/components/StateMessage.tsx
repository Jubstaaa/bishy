import { Button, EmptyState } from '@bishy/ui/kit'
import { AlertTriangle, Inbox01, RefreshCw01 } from '@untitledui/icons'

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
    const title = isError
        ? t('dashboard.table.error')
        : (empty?.title ?? t('dashboard.table.empty'))
    const hint = isError
        ? t('dashboard.table.errorHint')
        : (empty?.hint ?? t('dashboard.table.emptyHint'))
    return (
        <div role={isError ? 'alert' : 'status'}>
            <EmptyState
                actions={
                    isError ? (
                        <Button
                            color="secondary"
                            iconLeading={RefreshCw01}
                            onClick={onRetry}>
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
