import { PageHeader } from '@bishy/dashboard'

import { t } from '@/copy'
import { EntryTiles } from '@/menu/EntryTiles'
import { useMenuEntries } from '@/menu/useMenuEntries'
import { PageTitle } from '@/shell/PageTitle'

export function TransfersHubPage() {
    return (
        <div className="flex max-w-3xl flex-col gap-6">
            <PageTitle title={t('customer.transfers.title')} />
            <PageHeader
                description={t('customer.transfers.description')}
                title={t('customer.transfers.title')}
            />
            <EntryTiles entries={useMenuEntries('transfers')} />
        </div>
    )
}
