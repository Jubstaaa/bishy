import { Alert, AlertDescription } from '@bishy/ui/components/alert'
import { onlineManager } from '@tanstack/react-query'
import { WifiOff } from 'lucide-react'
import { useSyncExternalStore } from 'react'

import { t } from '../copy'

export function OfflineBanner() {
    const online = useSyncExternalStore(
        listener => onlineManager.subscribe(listener),
        () => onlineManager.isOnline()
    )
    if (online) return null
    return (
        <Alert className="rounded-none" role="status">
            <WifiOff />
            <AlertDescription>{t('errors.offline')}</AlertDescription>
        </Alert>
    )
}
