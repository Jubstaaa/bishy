import {
    customerAccountGetAccountSummaryOptions,
    customerCashbackGetCashbacksOptions,
} from '@bishy/api'
import { formatAmount, formatNumber, KpiGrid } from '@bishy/dashboard'
import { useQuery } from '@tanstack/react-query'
import { useState } from 'react'

import { t } from '@/copy'
import { Section } from '@/shell/Section'

export function CashbackSummary() {
    const [month] = useState(() => new Date().toISOString())
    const summary = useQuery(
        customerAccountGetAccountSummaryOptions({ query: { date: month } })
    )
    const campaigns = useQuery(
        customerCashbackGetCashbacksOptions({ query: { pageSize: 1 } })
    )
    return (
        <Section title={t('customer.home.cashback.title')}>
            <KpiGrid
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
