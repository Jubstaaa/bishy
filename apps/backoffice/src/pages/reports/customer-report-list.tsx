import type { EmployeeGetCustomerReportsViewModel } from '@bishy/api'

import { ResourceListPage } from '@bishy/dashboard'

import { t } from '@/copy'
import { resources } from '@/resources'

import { useCustomerReportColumns } from './use-customer-report-columns'

export function CustomerReportList() {
    return (
        <ResourceListPage<EmployeeGetCustomerReportsViewModel>
            basePath="/customers"
            columns={useCustomerReportColumns()}
            filtersCollapsed
            list={resources.customerReports.list}
            resource="customerReports"
            title={t('backoffice.customerReports.title')}
        />
    )
}
