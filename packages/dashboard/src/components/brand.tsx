import { Wordmark } from '@bishy/ui/brand'

import { t } from '../copy'

export function Brand({ appName }: { appName: string }) {
    return (
        <p className="flex items-center gap-2">
            <Wordmark alt={t('common.appName')} className="h-5" />
            <span className="text-sm font-medium text-muted-foreground">
                {appName.replace(/^Bishy\s*/, '')}
            </span>
        </p>
    )
}
