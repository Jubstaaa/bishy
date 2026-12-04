import { customerCashbackGetCashbacksOptions } from '@bishy/api'
import {
    DescriptionList,
    formatAmount,
    formatDateTime,
    imageUrlOf,
    LinkButton,
    PageHeader,
    StateMessage,
} from '@bishy/dashboard'
import { Skeleton } from '@bishy/ui/components/skeleton'
import { useQuery } from '@tanstack/react-query'
import { useParams } from 'react-router'

import { t } from '@/copy'
import { discountLabel } from '@/pages/cashback/discount-label'
import { PageTitle } from '@/shell/page-title'

const PAGE_SIZE = 50

export function CashbackDetailPage() {
    const { id } = useParams()
    const { data, isError, isPending, refetch } = useQuery(
        customerCashbackGetCashbacksOptions({ query: { pageSize: PAGE_SIZE } })
    )
    const campaign = data?.items.find(item => item.id === id)
    if (isError)
        return (
            <StateMessage
                isError
                onRetry={() => {
                    void refetch()
                }}
            />
        )
    if (isPending)
        return <Skeleton aria-busy="true" className="h-40 w-full rounded-xl" />
    if (!campaign)
        return (
            <div className="flex flex-col gap-4">
                <LinkButton to="/cashback">
                    {t('customer.cashback.detail.back')}
                </LinkButton>
                <StateMessage
                    empty={{
                        hint: '',
                        title: t('customer.cashback.detail.notFound'),
                    }}
                    isError={false}
                    onRetry={() => undefined}
                />
            </div>
        )
    const image = imageUrlOf(campaign.lightImageUrl)
    return (
        <div className="flex max-w-2xl flex-col gap-6">
            <PageTitle title={campaign.title} />
            <LinkButton to="/cashback">
                {t('customer.cashback.detail.back')}
            </LinkButton>
            <PageHeader
                description={campaign.description}
                title={campaign.title}
            />
            {image ? (
                <img
                    alt=""
                    className="aspect-video w-full rounded-xl object-contain"
                    src={image}
                />
            ) : null}
            <p className="text-2xl font-semibold text-emerald-600 tabular-nums">
                {discountLabel(campaign)}
            </p>
            <DescriptionList
                items={[
                    ...(campaign.maxDiscountAmount
                        ? [
                              {
                                  label: t(
                                      'customer.cashback.detail.maxDiscount'
                                  ),
                                  value: formatAmount(
                                      campaign.maxDiscountAmount,
                                      campaign.currency
                                  ),
                              },
                          ]
                        : []),
                    ...(campaign.maxUsageAmount
                        ? [
                              {
                                  label: t('customer.cashback.detail.maxUsage'),
                                  value: formatAmount(
                                      campaign.maxUsageAmount,
                                      campaign.currency
                                  ),
                              },
                          ]
                        : []),
                    {
                        label: t('customer.cashback.detail.period'),
                        value: campaign.endDate
                            ? `${formatDateTime(campaign.startDate)} - ${formatDateTime(campaign.endDate)}`
                            : t('customer.cashback.ongoing'),
                    },
                ]}
            />
            <section className="flex flex-col gap-2">
                <h2 className="text-lg font-semibold text-foreground">
                    {t('customer.cashback.detail.terms')}
                </h2>
                <p className="whitespace-pre-line text-muted-foreground">
                    {campaign.termsOfUse}
                </p>
            </section>
        </div>
    )
}
