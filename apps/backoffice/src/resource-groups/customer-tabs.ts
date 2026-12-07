import {
    employeeBankAccountGetBankAccounts,
    employeeCardGetCards,
    employeeCustomerGetCustomerAuthorizationAttempts,
    employeeCustomerGetUnCompletedCustomerById,
    employeeCustomerGetUnCompletedCustomers,
    employeeCustomerGetUnCompletedCustomersDownload,
    employeeNotificationCreateNotification,
    employeeNotificationGetNotifications,
    employeeProductGetProductPurchaseHistories,
    employeeSmsCreateSms,
    employeeSmsGetSms,
    employeeUserFortuneWheelGetUserFortuneWheels,
    employeeUserNoteCreateUserNote,
    employeeUserNoteDeleteUserNote,
    employeeUserNoteGetUserNotes,
} from '@bishy/api'
import { defineResources } from '@bishy/dashboard'

import { CREATED_FIRST } from '@/resource-groups/created-first'

export const customerTabsResources = defineResources({
    customerAuthorizationAttempts: {
        list: {
            call: employeeCustomerGetCustomerAuthorizationAttempts,
            filters: {
                appInformation: 'AppInformationQuery',
                deviceName: 'DeviceNameQuery',
                from: 'StartDate',
                ipAddress: 'IpAddressQuery',
                isSuccess: 'IsSuccess',
                operatingSystem: 'OperatingSystemQuery',
                to: 'EndDate',
                userId: 'UserId',
            },
            sorts: CREATED_FIRST,
        },
        permissions: { list: 'DisplayCustomerAuthorizationAttempt' },
    },
    customerBankAccounts: {
        list: {
            call: employeeBankAccountGetBankAccounts,
            filters: {
                bankName: 'BankNameQuery',
                customerId: 'CustomerId',
                from: 'StartDate',
                iban: 'IbanQuery',
                status: 'Status',
                to: 'EndDate',
            },
            sorts: CREATED_FIRST,
        },
        permissions: { list: 'DisplayBankAccount' },
    },
    customerCalls: { permissions: { create: 'StartCall' } },
    customerCards: {
        list: {
            call: employeeCardGetCards,
            filters: {
                from: 'StartDate',
                name: 'NameQuery',
                to: 'EndDate',
                userId: 'UserId',
            },
            sorts: CREATED_FIRST,
        },
        permissions: { list: 'DisplayCard' },
    },
    customerNotifications: {
        create: employeeNotificationCreateNotification,
        list: {
            call: employeeNotificationGetNotifications,
            filters: {
                content: 'ContentQuery',
                from: 'StartDate',
                isRead: 'IsRead',
                title: 'TitleQuery',
                to: 'EndDate',
                userId: 'UserId',
            },
            sorts: { date: 'CreateDate' },
        },
        permissions: {
            create: 'CreateNotification',
            list: 'DisplayNotification',
        },
    },
    customerPurchaseHistories: {
        list: {
            call: employeeProductGetProductPurchaseHistories,
            filters: { customerId: 'CustomerId' },
        },
        permissions: { list: 'PurchaseHistory' },
    },
    customerSms: {
        create: employeeSmsCreateSms,
        list: {
            call: employeeSmsGetSms,
            filters: {
                content: 'ContentQuery',
                from: 'StartDate',
                to: 'EndDate',
                userId: 'UserId',
            },
            sorts: CREATED_FIRST,
        },
        permissions: { create: 'CreateSms', list: 'DisplaySms' },
    },
    customerWheelSpins: {
        list: {
            call: employeeUserFortuneWheelGetUserFortuneWheels,
            filters: {
                amountMax: 'EndAmount',
                amountMin: 'StartAmount',
                from: 'StartDate',
                to: 'EndDate',
                type: 'FortuneWheelType',
                userId: 'UserId',
            },
            sorts: CREATED_FIRST,
        },
        permissions: {
            create: 'CreateUserFortuneWheel',
            list: 'DisplayUserFortuneWheel',
        },
    },
    uncompletedCustomers: {
        list: {
            call: employeeCustomerGetUnCompletedCustomers,
            download: {
                call: employeeCustomerGetUnCompletedCustomersDownload,
                fileName: 'UnCompletedCustomer.xlsx',
            },
            filters: {
                email: 'EmailQuery',
                from: 'StartDate',
                name: 'FullNameQuery',
                phone: 'PhoneQuery',
                to: 'EndDate',
            },
            sorts: CREATED_FIRST,
        },
        one: employeeCustomerGetUnCompletedCustomerById,
        permissions: {
            list: 'DisplayUnCompletedCustomer',
            show: 'DisplayUnCompletedCustomer',
        },
    },
    userNotes: {
        create: employeeUserNoteCreateUserNote,
        list: {
            call: employeeUserNoteGetUserNotes,
            filters: {
                content: 'ContentQuery',
                createdBy: 'CreatedBy',
                type: 'Type',
                userId: 'UserId',
            },
            sorts: CREATED_FIRST,
        },
        permissions: {
            create: 'CreateUserNote',
            delete: 'DeleteUserNote',
            list: 'DisplayUserNote',
        },
        remove: employeeUserNoteDeleteUserNote,
    },
})
