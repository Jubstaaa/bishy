import { employeeReportGetDashboardInfoOptions } from '@bishy/api'
import {
    formatMoney,
    formatNumber,
    KpiCard,
    PageHeader,
} from '@bishy/dashboard'
import { Skeleton } from '@heroui/react'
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

export function DashboardPage() {
    const { data, isError, isPending } = useQuery(
        employeeReportGetDashboardInfoOptions()
    )
    return (
        <div className="flex flex-col gap-6">
            <PageHeader
                description={t('backoffice.dashboard.description')}
                title={t('backoffice.dashboard.title')}
            />
            {isError ? (
                <p role="alert">{t('dashboard.table.error')}</p>
            ) : (
                <div className="grid gap-4 sm:grid-cols-2 xl:grid-cols-4">
                    {isPending
                        ? Array.from({ length: 8 }, (_, index) => (
                              <Skeleton
                                  className="h-24 rounded-xl"
                                  key={index}
                              />
                          ))
                        : [
                              ...MONEY_KPIS.map(key => (
                                  <KpiCard
                                      key={key}
                                      label={t(
                                          `backoffice.dashboard.kpis.${key}`
                                      )}
                                      value={formatMoney(data[key])}
                                  />
                              )),
                              ...COUNT_KPIS.map(key => (
                                  <KpiCard
                                      key={key}
                                      label={t(
                                          `backoffice.dashboard.kpis.${key}`
                                      )}
                                      value={formatNumber(data[key])}
                                  />
                              )),
                              <KpiCard
                                  key="dailyNewUsers"
                                  label={t(
                                      'backoffice.dashboard.kpis.dailyNewUsers'
                                  )}
                                  value={formatNumber(
                                      data.dailyNewCompletedUserCount +
                                          data.dailyNewUnCompletedUserCount
                                  )}
                              />,
                          ]}
                </div>
            )}
        </div>
    )
}
