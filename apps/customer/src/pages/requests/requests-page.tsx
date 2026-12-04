import { LinkButton, PageHeader } from '@bishy/dashboard'

import { t } from '@/copy'
import { IncomingRequests, SentRequests } from '@/pages/requests/request-lists'
import { PageTitle } from '@/shell/page-title'

export function RequestsPage() {
    return (
        <div className="flex max-w-3xl flex-col gap-6">
            <PageTitle title={t('customer.requests.title')} />
            <PageHeader
                actions={
                    <LinkButton to="/requests/new" variant="default">
                        {t('customer.requests.new.title')}
                    </LinkButton>
                }
                title={t('customer.requests.title')}
            />
            <IncomingRequests />
            <SentRequests />
        </div>
    )
}
