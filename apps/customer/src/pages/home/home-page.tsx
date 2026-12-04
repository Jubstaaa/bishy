import { PageHeader } from '@bishy/dashboard'
import { useQuery } from '@tanstack/react-query'

import { t } from '@/copy'
import { BalanceCard } from '@/pages/home/balance-card'
import { CardsSummary } from '@/pages/home/cards-summary'
import { CashbackSummary } from '@/pages/home/cashback-summary'
import { MonthCharts } from '@/pages/home/month-charts'
import { QuickActions } from '@/pages/home/quick-actions'
import { RecentTransactions } from '@/pages/home/recent-transactions'
import { StoriesRow } from '@/pages/home/stories-row'
import { profileQuery } from '@/profile-query'
import { PageTitle } from '@/shell/page-title'
import { HomeTour } from '@/tour/home-tour'

export function HomePage() {
    const { data: profile } = useQuery(profileQuery())
    return (
        <div className="flex flex-col gap-6">
            <PageTitle title={t('customer.nav.home')} />
            <HomeTour />
            <PageHeader
                description={t('customer.home.subtitle')}
                title={t('customer.home.greeting', {
                    name: profile?.name ?? '',
                })}
            />
            <StoriesRow />
            <div className="grid grid-cols-1 gap-6 lg:grid-cols-[3fr_2fr]">
                <div className="flex flex-col gap-6">
                    <div data-tour="accounts">
                        <BalanceCard />
                    </div>
                    <QuickActions />
                    <CashbackSummary />
                </div>
                <div className="flex flex-col gap-6">
                    <CardsSummary />
                    <RecentTransactions />
                </div>
            </div>
            <div className="grid grid-cols-1 gap-6 lg:grid-cols-2">
                <MonthCharts />
            </div>
        </div>
    )
}
