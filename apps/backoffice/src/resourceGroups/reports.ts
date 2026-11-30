import {
    employeeReportGetCustomers,
    employeeReportGetCustomersDownload,
} from '@bishy/api'
import { defineResources } from '@bishy/dashboard'

import { CREATED_FIRST } from '@/resourceGroups/createdFirst'

export const reportsResources = defineResources({
    customerReports: {
        list: {
            call: employeeReportGetCustomers,
            download: {
                call: employeeReportGetCustomersDownload,
                fileName: 'CustomerReport.xlsx',
            },
            filters: {
                balanceMax: 'MaxAccountBalance',
                balanceMin: 'MinAccountBalance',
                cardTypeId: 'CardTypeId',
                cashbackId: 'CashbackId',
                createFrom: 'StartCreateDate',
                createTo: 'EndCreateDate',
                currencyId: 'CurrencyId',
                hasCard: 'HasCard',
                hasSmsPermission: 'HasSmsPermission',
                isEmailVerified: 'IsEmailVerified',
                isFirstDepositCompleted: 'IsFirstDepositCompleted',
                operatingSystem: 'OperatingSystem',
                status: 'Status',
                transactionFrom: 'TransactionStartDate',
                transactionTo: 'TransactionEndDate',
                transactionType: 'TransactionType',
                volumeMax: 'MaxTransactionVolume',
                volumeMin: 'MinTransactionVolume',
            },
            sorts: CREATED_FIRST,
        },
        permissions: { list: 'DisplayCustomerReports' },
    },
})
