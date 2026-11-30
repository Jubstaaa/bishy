import { PageHeader } from '../components/PageHeader'
import { t } from '../copy'

export function ForbiddenPage() {
    return (
        <PageHeader
            description={t('dashboard.forbidden.description')}
            title={t('dashboard.forbidden.title')}
        />
    )
}
