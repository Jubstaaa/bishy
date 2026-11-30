import { employeeReportGetDashboardInfoOptions } from '@bishy/api'
import {
    BarBreakdownCard,
    DonutBreakdownCard,
    formatMoney,
    formatNumber,
    KpiGrid,
    PageHeader,
} from '@bishy/dashboard'
import { useQuery } from '@tanstack/react-query'

import { t } from '@/copy'
import { amountChart, countChart, userChart } from '@/pages/dashboardCharts'

const COUNT_KPIS = [
    'totalUserCount',
    'totalCompletedUserCount',
    'totalUnCompletedUserCount',
    'dailyTransferCount',
] as const

const MONEY_KPIS = [
    'totalBalanceInWallet',
    'dailyDepositAmount',
    'dailyPaymentAmount',
] as const

const KPI_COUNT = 8

export function DashboardPage() {
    const { data, isError, refetch } = useQuery(
        employeeReportGetDashboardInfoOptions()
    )
    const source = {
        isError,
        onRetry: () => {
            void refetch()
        },
    }
    return (
        <div className="flex flex-col gap-6">
            <PageHeader
                description={t('backoffice.dashboard.description')}
                title={t('backoffice.dashboard.title')}
            />
            <KpiGrid
                isError={isError}
                items={
                    data && [
                        ...MONEY_KPIS.map(key => ({
                            label: t(`backoffice.dashboard.kpis.${key}`),
                            value: formatMoney(data[key]),
                        })),
                        ...COUNT_KPIS.map(key => ({
                            label: t(`backoffice.dashboard.kpis.${key}`),
                            value: formatNumber(data[key]),
                        })),
                        {
                            label: t('backoffice.dashboard.kpis.dailyNewUsers'),
                            value: formatNumber(
                                data.dailyNewCompletedUserCount +
                                    data.dailyNewUnCompletedUserCount
                            ),
                        },
                    ]
                }
                placeholders={KPI_COUNT}
            />
            <div className="grid grid-cols-1 gap-6 lg:grid-cols-3">
                <div className="lg:col-span-2">
                    <BarBreakdownCard
                        {...source}
                        data={data && amountChart(data)}
                        description={t(
                            'backoffice.dashboard.charts.amounts.description'
                        )}
                        format={formatMoney}
                        title={t('backoffice.dashboard.charts.amounts.title')}
                    />
                </div>
                <DonutBreakdownCard
                    {...source}
                    data={data && userChart(data)}
                    description={t(
                        'backoffice.dashboard.charts.users.description'
                    )}
                    format={formatNumber}
                    title={t('backoffice.dashboard.charts.users.title')}
                />
                <div className="lg:col-span-3">
                    <BarBreakdownCard
                        {...source}
                        data={data && countChart(data)}
                        description={t(
                            'backoffice.dashboard.charts.counts.description'
                        )}
                        format={formatNumber}
                        title={t('backoffice.dashboard.charts.counts.title')}
                    />
                </div>
            </div>
        </div>
    )
}
