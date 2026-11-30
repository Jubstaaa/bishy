import {
    employeeCardTypeGetCardTypesOptions,
    employeeCashbackGetCashbacksOptions,
    employeeCurrencyGetCurrenciesOptions,
    type EmployeeGetCustomerReportsViewModel,
} from '@bishy/api'
import { ResourceListPage } from '@bishy/dashboard'
import { useQuery } from '@tanstack/react-query'
import { useMemo } from 'react'

import { t } from '@/copy'
import { resources } from '@/resources'

import { customerReportColumns } from './customerReportColumns'

const OPTION_PAGE = { query: { PageSize: 100 } }

export function CustomerReportList() {
    const cardTypes = useQuery(employeeCardTypeGetCardTypesOptions(OPTION_PAGE))
    const cashbacks = useQuery(employeeCashbackGetCashbacksOptions(OPTION_PAGE))
    const currencies = useQuery(
        employeeCurrencyGetCurrenciesOptions(OPTION_PAGE)
    )
    const columns = useMemo(
        () =>
            customerReportColumns({
                cardTypes: cardTypes.data?.items ?? [],
                cashbacks: cashbacks.data?.items ?? [],
                currencies: currencies.data?.items ?? [],
            }),
        [cardTypes.data, cashbacks.data, currencies.data]
    )
    return (
        <ResourceListPage<EmployeeGetCustomerReportsViewModel>
            basePath="/customers"
            columns={columns}
            filtersCollapsed
            list={resources.customerReports.list}
            resource="customerReports"
            title={t('backoffice.customerReports.title')}
        />
    )
}
