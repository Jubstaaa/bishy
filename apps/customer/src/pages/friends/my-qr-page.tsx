import { PageHeader, StateMessage } from '@bishy/dashboard'
import { Skeleton } from '@bishy/ui/components/skeleton'
import { useQuery } from '@tanstack/react-query'

import { t } from '@/copy'
import { AccountCodeMissing } from '@/friends/account-code-missing'
import { transferUrl } from '@/friends/app-links'
import { QrCard } from '@/friends/qr-card'
import { profileQuery } from '@/profile-query'
import { PageTitle } from '@/shell/page-title'

export function MyQrPage() {
    const { data, isError, refetch } = useQuery(profileQuery())
    return (
        <div className="flex max-w-3xl flex-col gap-6">
            <PageTitle title={t('customer.qr.mine.show')} />
            <PageHeader
                description={t('customer.qr.mine.tip')}
                title={t('customer.qr.mine.show')}
            />
            {isError ? (
                <StateMessage
                    isError
                    onRetry={() => {
                        void refetch()
                    }}
                />
            ) : data?.accountCode ? (
                <QrCard
                    copied={t('customer.qr.mine.copied')}
                    copy={t('customer.qr.mine.copy')}
                    label={t('customer.qr.mine.label')}
                    share={t('customer.qr.mine.share')}
                    shareText={t('customer.qr.mine.message', {
                        accountCode: data.accountCode,
                        name: `${data.name} ${data.surname}`,
                        url: transferUrl(data.accountCode),
                    })}
                    url={transferUrl(data.accountCode)}
                />
            ) : data ? (
                <AccountCodeMissing />
            ) : (
                <Skeleton
                    aria-busy="true"
                    className="h-72 max-w-sm rounded-2xl"
                />
            )}
        </div>
    )
}
