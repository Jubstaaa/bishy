import { EmptyState } from '@bishy/ui/kit'
import { Lock01 } from '@untitledui/icons'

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
