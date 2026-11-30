import {
    DashboardProviders,
    GuestRoute,
    LOGIN_PATH,
    NotFoundPage,
    ReauthDialog,
    SessionRoute,
} from '@bishy/dashboard'
import { QueryClientProvider } from '@tanstack/react-query'
import { BrowserRouter, Route, Routes } from 'react-router'

import type { Services } from '@/services'

import { t } from '@/copy'
import { CardDetailPage } from '@/pages/cards/CardDetailPage'
import { CardsPage } from '@/pages/cards/CardsPage'
import { CashbackPage } from '@/pages/cashback/CashbackPage'
import { FaqPage } from '@/pages/faq/FaqPage'
import { HomePage } from '@/pages/home/HomePage'
import { LimitsPage } from '@/pages/limits/LimitsPage'
import { NotificationsPage } from '@/pages/notifications/NotificationsPage'
import { ProfilePage } from '@/pages/profile/ProfilePage'
import { SendMoneyPage } from '@/pages/send/SendMoneyPage'
import { TransactionDetailPage } from '@/pages/transactions/TransactionDetailPage'
import { TransactionsPage } from '@/pages/transactions/TransactionsPage'
import { profileQuery } from '@/profileQuery'
import { CustomerLayout } from '@/shell/CustomerLayout'
import { CustomerLogin } from '@/shell/CustomerLogin'

export function App({ services }: { services: Services }) {
    return (
        <QueryClientProvider client={services.queryClient}>
            <BrowserRouter>
                <DashboardProviders>
                    <Routes>
                        <Route
                            element={
                                <GuestRoute profileQuery={profileQuery} />
                            }>
                            <Route
                                element={<CustomerLogin services={services} />}
                                path={LOGIN_PATH}
                            />
                        </Route>
                        <Route
                            element={
                                <SessionRoute profileQuery={profileQuery} />
                            }>
                            <Route
                                element={
                                    <CustomerLayout services={services} />
                                }>
                                <Route element={<HomePage />} index />
                                <Route element={<CardsPage />} path="/cards" />
                                <Route
                                    element={<CardDetailPage />}
                                    path="/cards/:id"
                                />
                                <Route
                                    element={<TransactionsPage />}
                                    path="/transactions"
                                />
                                <Route
                                    element={<SendMoneyPage />}
                                    path="/send"
                                />
                                <Route
                                    element={<TransactionDetailPage />}
                                    path="/transactions/:id"
                                />
                                <Route
                                    element={<NotificationsPage />}
                                    path="/notifications"
                                />
                                />
                                <Route
                                    element={<CashbackPage />}
                                    path="/cashback"
                                />
                                <Route element={<FaqPage />} path="/faq" />
                                <Route
                                    element={<LimitsPage />}
                                    path="/limits"
                                />
                                <Route
                                    element={
                                        <ProfilePage services={services} />
                                    }
                                    path="/profile"
                                />
                                <Route
                                    element={
                                        <NotFoundPage
                                            homeLabel={t('customer.nav.home')}
                                        />
                                    }
                                    path="*"
                                />
                            </Route>
                        </Route>
                    </Routes>
                    <ReauthDialog secret="pin" services={services} />
                </DashboardProviders>
            </BrowserRouter>
        </QueryClientProvider>
    )
}
