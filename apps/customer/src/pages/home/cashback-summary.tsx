import { customerCashbackGetCashbacksOptions } from '@bishy/api'
import { formatAmount, formatNumber, KpiGrid } from '@bishy/dashboard'
import { useQuery } from '@tanstack/react-query'

import { t } from '@/copy'
import { Section } from '@/shell/section'
import { useMonthlySummary } from '@/summary'

export function CashbackSummary() {
    const summary = useMonthlySummary()
    const campaigns = useQuery(
        customerCashbackGetCashbacksOptions({ query: { pageSize: 1 } })
    )
    return (
        <Section
            action={{
                label: t('customer.home.seeAll'),
                to: '/cashback',
            }}
            title={t('customer.home.cashback.title')}>
            <KpiGrid
                columns="grid-cols-2 sm:grid-cols-3"
                isError={summary.isError || campaigns.isError}
                items={
                    summary.data && campaigns.data
                        ? [
                              {
                                  label: t('customer.home.cashback.earned'),
                                  value: formatAmount(
                                      summary.data.incomingCashBack,
                                      summary.data.fiatCurrency
                                  ),
                              },
                              {
                                  label: t('customer.home.cashback.points'),
                                  value: `${formatNumber(summary.data.earnedPoints)} ${summary.data.pointCurrency.symbol}`,
                              },
                              {
                                  label: t('customer.home.cashback.campaigns'),
                                  value: formatNumber(campaigns.data.itemCount),
                              },
                          ]
                        : undefined
                }
                placeholders={3}
            />
        </Section>
    )
}
