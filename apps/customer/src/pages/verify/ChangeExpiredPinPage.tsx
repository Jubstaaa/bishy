import { PageHeader } from '@bishy/dashboard'

import { t } from '@/copy'
import { PageTitle } from '@/shell/PageTitle'

export function ChangeExpiredPinPage() {
    return (
        <main className="mx-auto flex max-w-md flex-col gap-6 p-4">
            <PageTitle title={t('customer.gates.pinTitle')} />
            <PageHeader
                description={t('customer.gates.placeholder')}
                title={t('customer.gates.pinTitle')}
            />
        </main>
    )
}
