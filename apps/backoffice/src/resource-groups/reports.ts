import {
    employeeNotificationGetNotifications,
    employeeNotificationGetNotificationsDownload,
    employeeReportGetCustomerEvents,
    employeeReportGetCustomerEventsDownload,
    employeeReportGetCustomers,
    employeeReportGetCustomersDownload,
    employeeSmsGetSms,
    employeeSmsGetSmsDownload,
} from '@bishy/api'
import { defineResources } from '@bishy/dashboard'

import { CREATED_FIRST } from '@/resource-groups/created-first'
import {
    NOTIFICATION_FILTERS,
    SMS_FILTERS,
} from '@/resource-groups/message-filters'

export const reportsResources = defineResources({
    customerEventReports: {
        list: {
            call: employeeReportGetCustomerEvents,
            download: {
                call: employeeReportGetCustomerEventsDownload,
                fileName: 'CustomerEventReport.xlsx',
            },
            filters: {
                from: 'StartDate',
                to: 'EndDate',
                transactionType: 'TransactionType',
                typeFilter: 'Type',
            },
        },
        permissions: { list: 'DisplayCustomerEventReports' },
    },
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
    notificationLogs: {
        list: {
            call: employeeNotificationGetNotifications,
            download: {
                call: employeeNotificationGetNotificationsDownload,
                fileName: 'Notifications.xlsx',
            },
            filters: NOTIFICATION_FILTERS,
            sorts: { date: 'Date' },
        },
        permissions: { list: 'DisplayNotification' },
    },
    smsLogs: {
        list: {
            call: employeeSmsGetSms,
            download: { call: employeeSmsGetSmsDownload, fileName: 'Sms.xlsx' },
            filters: SMS_FILTERS,
            sorts: CREATED_FIRST,
        },
        permissions: { list: 'DisplaySms' },
    },
})
