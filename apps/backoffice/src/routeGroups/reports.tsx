import { Route } from 'react-router'

import { CustomerReportList } from '@/pages/reports/CustomerReportList'

export const reportsRoutes = (
    <>
        <Route element={<CustomerReportList />} path="/customer-reports" />
    </>
)
