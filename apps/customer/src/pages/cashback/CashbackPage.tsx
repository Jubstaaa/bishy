import type { CustomerGetCashbacksForCustomerViewModel } from '@bishy/api'

import { customerCashbackGetCashbacksOptions } from '@bishy/api'
import {
    formatAmount,
    formatDateTime,
    formatNumber,
    PageHeader,
    StateMessage,
} from '@bishy/dashboard'
import { Card, Skeleton } from '@bishy/ui/kit'
import { useQuery } from '@tanstack/react-query'

import { t } from '@/copy'
import { PageTitle } from '@/shell/PageTitle'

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
            <div className="flex items-baseline justify-between gap-3">
                <h2 className="text-lg font-semibold">{campaign.title}</h2>
                <p className="shrink-0 font-semibold text-success-primary tabular-nums">
                    {discountLabel(campaign)}
                </p>
            </div>
            <p>{campaign.description}</p>
            <p className="text-sm text-tertiary">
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
                <summary className="cursor-pointer text-sm font-medium text-brand-secondary">
                    {t('customer.cashback.terms')}
                </summary>
                <p className="mt-2 text-sm text-tertiary">
                    {campaign.termsOfUse}
                </p>
            </details>
        </Card>
    )
}

function discountLabel({
    currency,
    discount,
    discountType,
}: CustomerGetCashbacksForCustomerViewModel): string {
    return discountType === 0
        ? `%${formatNumber(discount)}`
        : formatAmount(discount, currency)
}
