import {
    employeeAccountGetAccountById,
    employeeAccountGetAccounts,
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

import { CREATED_FIRST } from '@/resource-groups/created-first'

export const coreResources = defineResources({
    accounts: {
        list: {
            call: employeeAccountGetAccounts,
            filters: {
                balanceMax: 'MaxBalance',
                balanceMin: 'MinBalance',
                creditMax: 'MaxCreditBalance',
                creditMin: 'MinCreditBalance',
                debitMax: 'MaxDebitBalance',
                debitMin: 'MinDebitBalance',
                iban: 'IbanQuery',
                status: 'Status',
                userId: 'UserId',
            },
            sorts: CREATED_FIRST,
        },
        one: employeeAccountGetAccountById,
        permissions: {
            list: 'DisplayAccount',
            show: 'DisplayAccountDetail',
        },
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
                beginFrom: 'StartBeginDate',
                beginTo: 'EndBeginDate',
                code: 'CodeQuery',
                finishFrom: 'StartFinishDate',
                finishTo: 'EndFinishDate',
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
