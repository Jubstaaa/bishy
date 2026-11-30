import { Button, EmptyState } from '@heroui/react'
import { RefreshCw } from 'lucide-react'

import { t } from '../copy'

export function StateMessage({
    isError,
    onRetry,
}: {
    isError: boolean
    onRetry: () => void
}) {
    return (
        <EmptyState className="flex w-full flex-col items-center gap-2 py-10 text-center">
            <p className="font-medium" role={isError ? 'alert' : 'status'}>
                {t(isError ? 'dashboard.table.error' : 'dashboard.table.empty')}
            </p>
            <p className="text-sm text-muted">
                {t(
                    isError
                        ? 'dashboard.table.errorHint'
                        : 'dashboard.table.emptyHint'
                )}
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
