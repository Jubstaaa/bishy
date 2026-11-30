import { employeeReportGetDashboardInfoOptions } from '@bishy/api'
import {
    formatMoney,
    formatNumber,
    KpiGrid,
    PageHeader,
} from '@bishy/dashboard'
import { useQuery } from '@tanstack/react-query'

import { t } from '@/copy'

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
    const { data, isError } = useQuery(employeeReportGetDashboardInfoOptions())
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
        </div>
    )
}
