import type { EmployeeGetDashboardInfoViewModel } from '@bishy/api'

import { employeeReportGetDashboardInfoOptions } from '@bishy/api'
import {
    BarBreakdownCard,
    DonutBreakdownCard,
    formatMoney,
    formatNumber,
    KpiGrid,
    PageHeader,
    SectionTabs,
    SpreadsheetButton,
} from '@bishy/dashboard'
import { useQuery } from '@tanstack/react-query'

import { t } from '@/copy'
import { amountChart, countChart, userChart } from '@/pages/dashboard-charts'
import {
    DAILY_TILES,
    GENERAL_TILES,
    tileItems,
    tileRows,
} from '@/pages/dashboard-tiles'

type Info = EmployeeGetDashboardInfoViewModel

interface Source {
    data: Info | undefined
    isError: boolean
    onRetry: () => void
}

export function DashboardPage() {
    const { data, isError, refetch } = useQuery(
        employeeReportGetDashboardInfoOptions()
    )
    const source: Source = {
        data,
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
            <SectionTabs
                sections={[
                    {
                        content: <GeneralReports {...source} />,
                        id: 'general',
                        label: t('backoffice.dashboard.tabs.general'),
                    },
                    {
                        content: <DailyReports {...source} />,
                        id: 'daily',
                        label: t('backoffice.dashboard.tabs.daily'),
                    },
                ]}
            />
        </div>
    )
}

function DailyReports({ data, isError, onRetry }: Source) {
    return (
        <div className="flex flex-col gap-6">
            <div className="flex justify-end">
                <SpreadsheetButton
                    fileName={t('backoffice.dashboard.export.fileName')}
                    headers={[
                        t('backoffice.dashboard.export.metric'),
                        t('backoffice.dashboard.export.value'),
                    ]}
                    rows={data && tileRows(data, DAILY_TILES)}
                />
            </div>
            <KpiGrid
                columns="grid-cols-1 sm:grid-cols-2 xl:grid-cols-4"
                isError={isError}
                items={data && tileItems(data, DAILY_TILES)}
                placeholders={DAILY_TILES.length}
            />
            <div className="grid grid-cols-1 gap-6 lg:grid-cols-2">
                <BarBreakdownCard
                    data={data && amountChart(data)}
                    description={t(
                        'backoffice.dashboard.charts.amounts.description'
                    )}
                    format={formatMoney}
                    isError={isError}
                    onRetry={onRetry}
                    title={t('backoffice.dashboard.charts.amounts.title')}
                />
                <BarBreakdownCard
                    data={data && countChart(data)}
                    description={t(
                        'backoffice.dashboard.charts.counts.description'
                    )}
                    format={formatNumber}
                    isError={isError}
                    onRetry={onRetry}
                    title={t('backoffice.dashboard.charts.counts.title')}
                />
            </div>
        </div>
    )
}

function GeneralReports({ data, isError, onRetry }: Source) {
    return (
        <div className="flex flex-col gap-6">
            <KpiGrid
                isError={isError}
                items={data && tileItems(data, GENERAL_TILES)}
                placeholders={GENERAL_TILES.length}
            />
            <DonutBreakdownCard
                data={data && userChart(data)}
                description={t('backoffice.dashboard.charts.users.description')}
                format={formatNumber}
                isError={isError}
                onRetry={onRetry}
                title={t('backoffice.dashboard.charts.users.title')}
            />
        </div>
    )
}
