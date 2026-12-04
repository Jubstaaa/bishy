import { Lock } from 'lucide-react'

import { EmptyState } from '../components/EmptyState'
import { t } from '../copy'

export function ForbiddenPage() {
    return (
        <EmptyState
            description={t('dashboard.forbidden.description')}
            heading="h1"
            icon={Lock}
            title={t('dashboard.forbidden.title')}
        />
    )
}
