import { lazyPage } from '@bishy/dashboard'
import { Route } from 'react-router'

const DashboardPage = lazyPage(
    () => import('@/pages/DashboardPage'),
    'DashboardPage'
)
const NotificationList = lazyPage(
    () => import('@/pages/notifications/NotificationList'),
    'NotificationList'
)
const ProfilePage = lazyPage(
    () => import('@/pages/profile/ProfilePage'),
    'ProfilePage'
)
const SupportPage = lazyPage(
    () => import('@/pages/support/SupportPage'),
    'SupportPage'
)
const TaxExemptionPage = lazyPage(
    () => import('@/pages/tax-exemption/TaxExemptionPage'),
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
