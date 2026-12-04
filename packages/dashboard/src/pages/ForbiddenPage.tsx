import { Lock01 } from '@untitledui/icons'

import { EmptyState } from '../components/EmptyState'
import { t } from '../copy'

export function ForbiddenPage() {
    return (
        <EmptyState
            description={t('dashboard.forbidden.description')}
            heading="h1"
            icon={Lock01}
            title={t('dashboard.forbidden.title')}
        />
    )
}
