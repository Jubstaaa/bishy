import {
    employeeTransactionGetTransactionById,
    employeeTransactionGetTransactions,
} from '@bishy/api'
import { defineResources } from '@bishy/dashboard'

export const ledgerResources = defineResources({
    transactions: {
        list: {
            call: employeeTransactionGetTransactions,
            filters: {
                accountId: 'AccountId',
                from: 'StartDate',
                search: 'SearchQuery',
                to: 'EndDate',
                type: 'TransactionType',
            },
        },
        one: employeeTransactionGetTransactionById,
        permissions: {
            list: 'DisplayTransaction',
            show: 'DisplayTransactionDetail',
        },
    },
})
