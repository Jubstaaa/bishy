import { EmptyState } from '@bishy/ui/kit'

import { LinkButton } from '../components/LinkButton'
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
