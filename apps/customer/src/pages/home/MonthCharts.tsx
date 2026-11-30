import { BarBreakdownCard, DonutBreakdownCard } from '@bishy/dashboard'
import { formatAmount } from '@bishy/dashboard'

import { t } from '@/copy'
import { useMonthlySummary } from '@/summary'

const SPENDING = [
    ['outgoingVirtualCard', 'virtualCard'],
    ['outgoingPhysicalCard', 'physicalCard'],
    ['outgoingTransfer', 'transfer'],
    ['outgoingQr', 'qr'],
    ['outgoingBillPayment', 'bills'],
    ['withdrawMoney', 'withdraw'],
] as const

export function MonthCharts() {
    const { data, isError, refetch } = useMonthlySummary()
    const source = {
        isError,
        onRetry: () => {
            void refetch()
        },
    }
    const format = (value: number) =>
        data ? formatAmount(value, data.fiatCurrency) : String(value)
    return (
        <>
            <DonutBreakdownCard
                {...source}
                data={
                    data && [
                        {
                            key: 'incoming',
                            label: t('customer.home.flow.incoming'),
                            value: data.totalIncoming,
                        },
                        {
                            key: 'outgoing',
                            label: t('customer.home.flow.outgoing'),
                            value: data.totalOutgoing,
                        },
                    ]
                }
                description={t('customer.home.flow.caption')}
                format={format}
                title={t('customer.home.flow.title')}
            />
            <BarBreakdownCard
                {...source}
                data={
                    data &&
                    SPENDING.map(([field, key]) => ({
                        key,
                        label: t(`customer.home.spending.${key}`),
                        value: data[field],
                    }))
                }
                format={format}
                title={t('customer.home.spending.title')}
            />
        </>
    )
}
