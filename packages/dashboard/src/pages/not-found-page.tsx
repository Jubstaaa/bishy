import { EmptyState } from '../components/empty-state'
import { LinkButton } from '../components/link-button'
import { t } from '../copy'

export function NotFoundPage({ homeLabel }: { homeLabel: string }) {
    return (
        <EmptyState
            actions={<LinkButton to="/">{homeLabel}</LinkButton>}
            description={t('dashboard.notFound.description')}
            heading="h1"
            title={t('dashboard.notFound.title')}
        />
    )
}
