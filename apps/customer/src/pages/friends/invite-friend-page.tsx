import { PageHeader, StateMessage } from '@bishy/dashboard'
import { Skeleton } from '@bishy/ui/components/skeleton'
import { useQuery } from '@tanstack/react-query'

import { t } from '@/copy'
import { AccountCodeMissing } from '@/friends/account-code-missing'
import { invitationUrl } from '@/friends/app-links'
import { QrCard } from '@/friends/qr-card'
import { profileQuery } from '@/profile-query'
import { PageTitle } from '@/shell/page-title'

export function InviteFriendPage() {
    const { data, isError, refetch } = useQuery(profileQuery())
    return (
        <div className="flex max-w-3xl flex-col gap-6">
            <PageTitle title={t('customer.friends.invite.title')} />
            <PageHeader
                description={t('customer.friends.invite.subtitle')}
                title={t('customer.friends.invite.title')}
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
                    copied={t('customer.friends.invite.copied')}
                    copy={t('customer.friends.invite.copy')}
                    label={t('customer.friends.invite.qrLabel')}
                    share={t('customer.friends.invite.share')}
                    shareText={t('customer.friends.invite.message', {
                        url: invitationUrl(data.accountCode),
                    })}
                    url={invitationUrl(data.accountCode)}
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
