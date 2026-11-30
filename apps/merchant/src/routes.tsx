import { Route } from 'react-router'

import { DashboardPage } from '@/pages/DashboardPage'
import { NotificationList } from '@/pages/notifications/NotificationList'
import { ProfilePage } from '@/pages/profile/ProfilePage'
import { SupportPage } from '@/pages/support/SupportPage'
import { TaxExemptionPage } from '@/pages/taxExemption/TaxExemptionPage'

export const resourceRoutes = (
    <>
        <Route element={<DashboardPage />} index />
        <Route element={<NotificationList />} path="/notifications" />
        <Route element={<ProfilePage />} path="/profile" />
        <Route element={<SupportPage />} path="/support" />
        <Route element={<TaxExemptionPage />} path="/tax-exemption" />
    </>
)
