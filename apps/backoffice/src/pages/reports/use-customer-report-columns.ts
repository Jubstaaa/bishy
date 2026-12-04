import {
    employeeCardTypeGetCardTypesOptions,
    employeeCashbackGetCashbacksOptions,
    employeeCurrencyGetCurrenciesOptions,
} from '@bishy/api'
import { useQuery } from '@tanstack/react-query'
import { useMemo } from 'react'

import { customerReportColumns } from './customer-report-columns'

const OPTION_PAGE = { query: { PageSize: 100 } }

export function useCustomerReportColumns() {
    const cardTypes = useQuery(employeeCardTypeGetCardTypesOptions(OPTION_PAGE))
    const cashbacks = useQuery(employeeCashbackGetCashbacksOptions(OPTION_PAGE))
    const currencies = useQuery(
        employeeCurrencyGetCurrenciesOptions(OPTION_PAGE)
    )
    return useMemo(
        () =>
            customerReportColumns({
                cardTypes: cardTypes.data?.items ?? [],
                cashbacks: cashbacks.data?.items ?? [],
                currencies: currencies.data?.items ?? [],
            }),
        [cardTypes.data, cashbacks.data, currencies.data]
    )
}
