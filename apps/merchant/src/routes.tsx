import { Route } from 'react-router'

import { DashboardPage } from '@/pages/DashboardPage'
import { NotificationList } from '@/pages/notifications/NotificationList'
import { ProfilePage } from '@/pages/profile/ProfilePage'

export const resourceRoutes = (
    <>
        <Route element={<DashboardPage />} index />
        <Route element={<NotificationList />} path="/notifications" />
        <Route element={<ProfilePage />} path="/profile" />
    </>
)
