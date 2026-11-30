import { customerAccountGetAccountDetailsOptions } from '@bishy/api'
import { DescriptionList, PageHeader, StateMessage } from '@bishy/dashboard'
import { Skeleton } from '@bishy/ui/components/skeleton'
import { useQuery } from '@tanstack/react-query'

import { t } from '@/copy'
import { PageTitle } from '@/shell/PageTitle'

export function AccountDetailsPage() {
    const { data, isError, isPending, refetch } = useQuery(
        customerAccountGetAccountDetailsOptions()
    )
    return (
        <div className="flex max-w-3xl flex-col gap-6">
            <PageTitle title={t('customer.accountDetails.title')} />
            <PageHeader
                description={t('customer.accountDetails.description')}
                title={t('customer.accountDetails.title')}
            />
            {isError ? (
                <StateMessage
                    isError
                    onRetry={() => {
                        void refetch()
                    }}
                />
            ) : isPending ? (
                <Skeleton
                    aria-busy="true"
                    className="h-40 w-full rounded-2xl"
                />
            ) : data.length === 0 ? (
                <p className="text-muted-foreground">
                    {t('customer.accountDetails.empty')}
                </p>
            ) : (
                <DescriptionList
                    items={data.map(({ description, title, value }) => ({
                        label: description
                            ? `${title} · ${description}`
                            : title,
                        value,
                    }))}
                />
            )}
        </div>
    )
}
