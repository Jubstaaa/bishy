import { onlineManager } from '@tanstack/react-query'
import { useSyncExternalStore } from 'react'

import { t } from '../copy'
import { StatusAlert } from './status-alert'

export function OfflineBanner() {
    const online = useSyncExternalStore(
        listener => onlineManager.subscribe(listener),
        () => onlineManager.isOnline()
    )
    if (online) return null
    return (
        <StatusAlert className="rounded-none" tone="warning">
            {t('errors.offline')}
        </StatusAlert>
    )
}
