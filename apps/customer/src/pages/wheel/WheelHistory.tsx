import { customerUserFortuneWheelGetUserFortuneWheelsOptions } from '@bishy/api'
import { formatDateTime, formatNumber, StateMessage } from '@bishy/dashboard'
import { Skeleton } from '@bishy/ui/components/skeleton'
import { useQuery } from '@tanstack/react-query'

import { t } from '@/copy'
import { Section } from '@/shell/Section'

const HISTORY_SIZE = 20

const TYPE_LABEL = [
    'customer.wheel.types.pass',
    'customer.wheel.types.reward',
    'customer.wheel.types.tryAgain',
] as const

export function WheelHistory() {
    const { data, isError, isPending, refetch } = useQuery(
        customerUserFortuneWheelGetUserFortuneWheelsOptions({
            query: { PageSize: HISTORY_SIZE },
        })
    )
    return (
        <Section title={t('customer.wheel.history.title')}>
            {isError ? (
                <StateMessage
                    isError
                    onRetry={() => {
                        void refetch()
                    }}
                />
            ) : isPending ? (
                <Skeleton aria-busy="true" className="h-24 w-full" />
            ) : data.items.length === 0 ? (
                <StateMessage
                    empty={{
                        hint: t('customer.wheel.history.empty.hint'),
                        title: t('customer.wheel.history.empty.title'),
                    }}
                    isError={false}
                    onRetry={() => undefined}
                />
            ) : (
                <ul className="flex flex-col divide-y rounded-2xl ring-1 bg-ui-primary ring-ui-secondary">
                    {data.items.map(item => (
                        <li
                            className="flex items-baseline justify-between gap-3 p-3"
                            key={item.id}>
                            <div>
                                <p className="font-medium text-ui-primary">
                                    {t(TYPE_LABEL[item.type])}
                                </p>
                                <p className="text-sm text-tertiary">
                                    {formatDateTime(item.date)}
                                </p>
                            </div>
                            {item.amount > 0 ? (
                                <p className="font-semibold text-success-primary tabular-nums">
                                    +{formatNumber(item.amount)}
                                </p>
                            ) : null}
                        </li>
                    ))}
                </ul>
            )}
        </Section>
    )
}
