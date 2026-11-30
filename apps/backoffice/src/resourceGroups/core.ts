import {
    employeeAccountGetAccountById,
    employeeAccountGetAccounts,
    employeeCurrencyGetCurrencies,
    employeeCustomerGetCustomerById,
    employeeCustomerGetCustomers,
    employeeCustomerUpdateCustomer,
    employeeReferenceCodeCreateReferenceCode,
    employeeReferenceCodeDeleteReferenceCode,
    employeeReferenceCodeGetReferenceCodeById,
    employeeReferenceCodeGetReferenceCodes,
    employeeReferenceCodeUpdateReferenceCode,
} from '@bishy/api'
import { defineResources } from '@bishy/dashboard'

import { CREATED_FIRST } from '@/resourceGroups/createdFirst'

export const coreResources = defineResources({
    accounts: {
        list: {
            call: employeeAccountGetAccounts,
            filters: { iban: 'IbanQuery', status: 'Status', userId: 'UserId' },
            sorts: CREATED_FIRST,
        },
        one: employeeAccountGetAccountById,
        permissions: {
            list: 'DisplayAccount',
            show: 'DisplayAccountDetail',
        },
    },
    currencies: {
        list: { call: employeeCurrencyGetCurrencies },
        permissions: { list: 'DisplayCurrency' },
    },
    customers: {
        list: {
            call: employeeCustomerGetCustomers,
            filters: {
                accountCode: 'AccountCodeQuery',
                email: 'EmailQuery',
                from: 'StartRegisterDate',
                identityNumber: 'IdentityNumberQuery',
                name: 'FullNameQuery',
                phone: 'PhoneQuery',
                status: 'Status',
                to: 'EndRegisterDate',
            },
            sorts: CREATED_FIRST,
        },
        one: employeeCustomerGetCustomerById,
        permissions: {
            edit: 'UpdateCustomer',
            list: 'DisplayCustomer',
            show: 'DisplayCustomerDetail',
        },
        update: employeeCustomerUpdateCustomer,
    },
    dashboard: { permissions: { list: 'DisplayDashboardReports' } },
    profile: { permissions: { list: true } },
    referenceCodes: {
        create: employeeReferenceCodeCreateReferenceCode,
        list: {
            call: employeeReferenceCodeGetReferenceCodes,
            filters: {
                code: 'CodeQuery',
                status: 'Status',
                userId: 'UserId',
            },
            sorts: CREATED_FIRST,
        },
        one: employeeReferenceCodeGetReferenceCodeById,
        permissions: {
            create: 'CreateReferenceCode',
            delete: 'DeleteReferenceCode',
            edit: 'UpdateReferenceCode',
            list: 'DisplayReferenceCode',
            show: 'DisplayReferenceCodeDetail',
        },
        remove: employeeReferenceCodeDeleteReferenceCode,
        update: employeeReferenceCodeUpdateReferenceCode,
    },
})
