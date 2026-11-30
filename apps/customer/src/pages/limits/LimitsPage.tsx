import {
    customerAccountGetAccountLimitsByTokenOptions,
    limitsResponseSchema,
} from '@bishy/api'
import { formatAmount, PageHeader, StateMessage } from '@bishy/dashboard'
import { Card, CardContent } from '@bishy/ui/components/card'
import { Skeleton } from '@bishy/ui/components/skeleton'
import { useQuery } from '@tanstack/react-query'

import { t } from '@/copy'
import { PageTitle } from '@/shell/PageTitle'
import { Section } from '@/shell/Section'

export function LimitsPage() {
    const { data, isError, isPending, refetch } = useQuery({
        ...customerAccountGetAccountLimitsByTokenOptions(),
        select: payload => limitsResponseSchema.parse(payload),
    })
    return (
        <div className="flex max-w-3xl flex-col gap-6">
            <PageTitle title={t('customer.limits.title')} />
            <PageHeader
                description={t('customer.limits.description')}
                title={t('customer.limits.title')}
            />
            {isError ? (
                <StateMessage
                    isError
                    onRetry={() => {
                        void refetch()
                    }}
                />
            ) : isPending ? (
                <div aria-busy="true" className="flex flex-col gap-3">
                    <Skeleton className="h-24 rounded-2xl" />
                    <Skeleton className="h-24 rounded-2xl" />
                </div>
            ) : (
                <>
                    <Section title={t('customer.limits.limits')}>
                        <ul className="flex flex-col gap-3">
                            {data.limits.map(limit => (
                                <li key={limit.title}>
                                    <Card>
                                        <CardContent className="flex flex-col gap-3">
                                            <div>
                                                <p className="font-medium">
                                                    {limit.title}
                                                </p>
                                                <p className="text-sm text-muted-foreground">
                                                    {limit.description}
                                                </p>
                                            </div>
                                            <dl className="grid grid-cols-2 gap-3">
                                                <Amount
                                                    currency={limit.currency}
                                                    label={t(
                                                        'customer.limits.daily'
                                                    )}
                                                    value={limit.daily}
                                                />
                                                <Amount
                                                    currency={limit.currency}
                                                    label={t(
                                                        'customer.limits.monthly'
                                                    )}
                                                    value={limit.monthly}
                                                />
                                            </dl>
                                        </CardContent>
                                    </Card>
                                </li>
                            ))}
                        </ul>
                    </Section>
                    <Section title={t('customer.limits.fees')}>
                        <ul className="flex flex-col gap-3">
                            {data.fees.map(fee => (
                                <li key={fee.title}>
                                    <Card>
                                        <CardContent className="flex items-center justify-between gap-3">
                                            <div className="min-w-0">
                                                <p className="font-medium">
                                                    {fee.title}
                                                </p>
                                                <p className="text-sm text-muted-foreground">
                                                    {fee.description}
                                                </p>
                                            </div>
                                            <p className="shrink-0 font-semibold tabular-nums">
                                                {fee.amount === 0
                                                    ? t('customer.limits.free')
                                                    : formatAmount(
                                                          fee.amount,
                                                          fee.currency
                                                      )}
                                            </p>
                                        </CardContent>
                                    </Card>
                                </li>
                            ))}
                        </ul>
                    </Section>
                </>
            )}
        </div>
    )
}

function Amount({
    currency,
    label,
    value,
}: {
    currency: { isSymbolOnRight: boolean; symbol: string }
    label: string
    value: null | number | undefined
}) {
    return (
        <div>
            <dt className="text-sm text-muted-foreground">{label}</dt>
            <dd className="font-semibold tabular-nums">
                {value == null
                    ? t('customer.limits.unlimited')
                    : formatAmount(value, currency)}
            </dd>
        </div>
    )
}
