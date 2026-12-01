import { Alert } from '@bishy/ui/kit'
import { onlineManager } from '@tanstack/react-query'
import { useSyncExternalStore } from 'react'

import { t } from '../copy'

export function OfflineBanner() {
    const online = useSyncExternalStore(
        listener => onlineManager.subscribe(listener),
        () => onlineManager.isOnline()
    )
    if (online) return null
    return (
        <Alert className="rounded-none" tone="warning">
            {t('errors.offline')}
        </Alert>
    )
}
