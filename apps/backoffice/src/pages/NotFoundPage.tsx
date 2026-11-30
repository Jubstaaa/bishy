import { LinkButton, PageHeader } from '@bishy/dashboard'

import { t } from '@/copy'

export function NotFoundPage() {
    return (
        <PageHeader
            actions={
                <LinkButton to="/">
                    {t('backoffice.resources.dashboard')}
                </LinkButton>
            }
            description={t('backoffice.notFound.description')}
            title={t('backoffice.notFound.title')}
        />
    )
}
