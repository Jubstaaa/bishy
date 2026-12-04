import type { CustomerGetCashbacksForCustomerViewModel } from '@bishy/api'

import { customerCashbackGetCashbacksOptions } from '@bishy/api'
import {
    formatAmount,
    formatDateTime,
    PageHeader,
    StateMessage,
} from '@bishy/dashboard'
import { Card, CardContent } from '@bishy/ui/components/card'
import { Skeleton } from '@bishy/ui/components/skeleton'
import { useQuery } from '@tanstack/react-query'
import { Link } from 'react-router'

import { t } from '@/copy'
import { discountLabel } from '@/pages/cashback/discount-label'
import { PageTitle } from '@/shell/page-title'

const PAGE_SIZE = 50

export function CashbackPage() {
    const { data, isError, isPending, refetch } = useQuery(
        customerCashbackGetCashbacksOptions({ query: { pageSize: PAGE_SIZE } })
    )
    return (
        <div className="flex max-w-3xl flex-col gap-6">
            <PageTitle title={t('customer.cashback.title')} />
            <PageHeader
                description={t('customer.cashback.description')}
                title={t('customer.cashback.title')}
            />
            {isError ? (
                <StateMessage
                    isError
                    onRetry={() => {
                        void refetch()
                    }}
                />
            ) : isPending ? (
                <Skeleton aria-busy="true" className="h-40 w-full rounded-xl" />
            ) : data.items.length === 0 ? (
                <StateMessage
                    empty={{
                        hint: t('customer.cashback.empty.hint'),
                        title: t('customer.cashback.empty.title'),
                    }}
                    isError={false}
                    onRetry={() => undefined}
                />
            ) : (
                <ul className="flex flex-col gap-4">
                    {data.items.map(campaign => (
                        <li key={campaign.id}>
                            <Campaign campaign={campaign} />
                        </li>
                    ))}
                </ul>
            )}
        </div>
    )
}

function Campaign({
    campaign,
}: {
    campaign: CustomerGetCashbacksForCustomerViewModel
}) {
    return (
        <Card className="gap-2">
            <CardContent>
                <div className="flex items-baseline justify-between gap-3">
                    <h2 className="text-lg font-semibold">
                        <Link
                            className="rounded text-foreground outline-ring focus-visible:outline-2 focus-visible:outline-offset-2"
                            to={`/cashback/${campaign.id}`}>
                            {campaign.title}
                        </Link>
                    </h2>
                    <p className="shrink-0 font-semibold text-emerald-600 tabular-nums">
                        {discountLabel(campaign)}
                    </p>
                </div>
                <p>{campaign.description}</p>
                <p className="text-sm text-muted-foreground">
                    {campaign.maxDiscountAmount
                        ? `${t('customer.cashback.maxDiscount', {
                              amount: formatAmount(
                                  campaign.maxDiscountAmount,
                                  campaign.currency
                              ),
                          })} · `
                        : ''}
                    {campaign.endDate
                        ? t('customer.cashback.until', {
                              date: formatDateTime(campaign.endDate),
                          })
                        : t('customer.cashback.ongoing')}
                </p>
                <details>
                    <summary className="cursor-pointer text-sm font-medium text-primary">
                        {t('customer.cashback.terms')}
                    </summary>
                    <p className="mt-2 text-sm text-muted-foreground">
                        {campaign.termsOfUse}
                    </p>
                </details>
            </CardContent>
        </Card>
    )
}
