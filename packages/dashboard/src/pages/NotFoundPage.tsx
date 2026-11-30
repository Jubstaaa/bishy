import { LinkButton } from '../components/LinkButton'
import { PageHeader } from '../components/PageHeader'
import { t } from '../copy'

export function NotFoundPage({ homeLabel }: { homeLabel: string }) {
    return (
        <PageHeader
            actions={<LinkButton to="/">{homeLabel}</LinkButton>}
            description={t('dashboard.notFound.description')}
            title={t('dashboard.notFound.title')}
        />
    )
}
