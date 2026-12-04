import { lazyPage } from '@bishy/dashboard'
import { Route } from 'react-router'

const CustomerEventReportList = lazyPage(
    () => import('@/pages/reports/customer-event-report-list'),
    'CustomerEventReportList'
)
const CustomerReportList = lazyPage(
    () => import('@/pages/reports/customer-report-list'),
    'CustomerReportList'
)
const NotificationLogList = lazyPage(
    () => import('@/pages/reports/notification-log-list'),
    'NotificationLogList'
)
const SmsLogList = lazyPage(
    () => import('@/pages/reports/sms-log-list'),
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
