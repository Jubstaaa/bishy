import { lazyPage } from '@bishy/dashboard'
import { Route } from 'react-router'

const DashboardPage = lazyPage(
    () => import('@/pages/dashboard-page'),
    'DashboardPage'
)
const NotificationList = lazyPage(
    () => import('@/pages/notifications/notification-list'),
    'NotificationList'
)
const ProfilePage = lazyPage(
    () => import('@/pages/profile/profile-page'),
    'ProfilePage'
)
const SupportPage = lazyPage(
    () => import('@/pages/support/support-page'),
    'SupportPage'
)
const TaxExemptionPage = lazyPage(
    () => import('@/pages/tax-exemption/tax-exemption-page'),
    'TaxExemptionPage'
)

export const resourceRoutes = (
    <>
        <Route element={<DashboardPage />} index />
        <Route element={<NotificationList />} path="/notifications" />
        <Route element={<ProfilePage />} path="/profile" />
        <Route element={<SupportPage />} path="/support" />
        <Route element={<TaxExemptionPage />} path="/tax-exemption" />
    </>
)
