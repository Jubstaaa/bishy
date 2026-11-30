import { PageHeader } from '@bishy/dashboard'

import { t } from '@/copy'

export function ForbiddenPage() {
    return (
        <PageHeader
            description={t('backoffice.forbidden.description')}
            title={t('backoffice.forbidden.title')}
        />
    )
}
