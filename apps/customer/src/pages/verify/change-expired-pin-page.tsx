import { PageHeader, PasswordForm } from '@bishy/dashboard'
import { useQueryClient } from '@tanstack/react-query'

import { t } from '@/copy'
import { profileQuery } from '@/profile-query'
import { PageTitle } from '@/shell/page-title'

export function ChangeExpiredPinPage() {
    const queryClient = useQueryClient()
    return (
        <main className="mx-auto flex max-w-md flex-col gap-6 p-4">
            <PageTitle title={t('customer.gates.pinTitle')} />
            <PageHeader
                description={t('customer.gates.pin.description')}
                title={t('customer.gates.pinTitle')}
            />
            <PasswordForm
                kind="pin"
                onSuccess={() => {
                    void queryClient.invalidateQueries(profileQuery())
                }}
            />
        </main>
    )
}
