import { Route } from 'react-router'

import { CustomerEventReportList } from '@/pages/reports/CustomerEventReportList'
import { CustomerReportList } from '@/pages/reports/CustomerReportList'
import { NotificationLogList } from '@/pages/reports/NotificationLogList'
import { SmsLogList } from '@/pages/reports/SmsLogList'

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
