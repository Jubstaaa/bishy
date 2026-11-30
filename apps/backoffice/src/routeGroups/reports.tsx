import { lazyPage } from '@bishy/dashboard'
import { Route } from 'react-router'

const CustomerEventReportList = lazyPage(
    () => import('@/pages/reports/CustomerEventReportList'),
    'CustomerEventReportList'
)
const CustomerReportList = lazyPage(
    () => import('@/pages/reports/CustomerReportList'),
    'CustomerReportList'
)
const NotificationLogList = lazyPage(
    () => import('@/pages/reports/NotificationLogList'),
    'NotificationLogList'
)
const SmsLogList = lazyPage(
    () => import('@/pages/reports/SmsLogList'),
    'SmsLogList'
)

export const reportsRoutes = (
    <>
        <Route element={<CustomerReportList />} path="/customer-reports" />
        <Route
            element={<CustomerEventReportList />}
            path="/customer-event-reports"
        />
        <Route element={<SmsLogList />} path="/sms-logs" />
        <Route element={<NotificationLogList />} path="/notification-logs" />
    </>
)
