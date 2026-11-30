import { cardsResponseSchema, limitsResponseSchema } from '@bishy/api'
import {
    zBrandUserGetUserProfileResponse,
    zCommonNotificationGetNotificationsResponse,
    zCustomerAccountGetAccountsResponse,
    zCustomerAccountGetAccountSummaryResponse,
    zCustomerCardGetCardByIdResponse,
    zCustomerCashbackGetCashbacksResponse,
    zCustomerTransactionGetTransactionsResponse,
    zCustomerUserGetUserProfileResponse,
    zEmployeeAccountGetAccountsResponse,
    zEmployeeBankBinGetBankBinByIdResponse,
    zEmployeeBankGetBankByIdResponse,
    zEmployeeBrandGetBrandByIdResponse,
    zEmployeeCallRequestGetCallRequestsResponse,
    zEmployeeCardTypeGetCardTypeByIdResponse,
    zEmployeeContactGetContactsResponse,
    zEmployeeContractedBankAccountGetContractedBankAccountByIdResponse,
    zEmployeeCorporateGetCorporateByIdResponse,
    zEmployeeCurrencyGetCurrenciesResponse,
    zEmployeeCustomerGetCustomerByIdResponse,
    zEmployeeCustomerGetCustomersResponse,
    zEmployeeEmployeeGetEmployeeByIdResponse,
    zEmployeeFaqGetFaqByIdResponse,
    zEmployeeFeedbackGetFeedbacksResponse,
    zEmployeeFeedbackTemplateGetFeedbackTemplateByIdResponse,
    zEmployeeNotificationTemplateConfigGetNotificationTemplateConfigByIdResponse,
    zEmployeeNotificationTemplateGetNotificationTemplateByIdResponse,
    zEmployeeOrganizationCategoryGetOrganizationCategoryByIdResponse,
    zEmployeeOrganizationGetOrganizationByIdResponse,
    zEmployeeReferenceCodeGetReferenceCodesResponse,
    zEmployeeReportGetDashboardInfoResponse,
    zEmployeeRoleGetPermissionsResponse,
    zEmployeeRoleGetRoleByIdResponse,
    zEmployeeSmsTemplateGetSmsTemplateByIdResponse,
    zEmployeeTemplateParameterGetTemplateParameterByIdResponse,
    zEmployeeTransactionGetTransactionsResponse,
    zEmployeeUserGetUserProfileResponse,
    zEmployeeVposApplyGetVposAppliesResponse,
} from '@bishy/api/schemas'
import { describe, expect, it } from 'vitest'

import { employees, permissionGroups, roles } from './accessFixtures'
import { brandProfile, notifications } from './brandFixtures'
import {
    cardTypes,
    organizationCategories,
    organizations,
} from './catalogFixtures'
import { faqs, feedbackTemplates, smsTemplates } from './contentFixtures'
import {
    accountLimits,
    accountSummary,
    cards,
    cashbacks,
    customerAccounts,
    customerProfile,
    transactions,
} from './customerFixtures'
import {
    accounts,
    currencies,
    customerDetail,
    customers,
    dashboardInfo,
    employeeProfile,
    referenceCodes,
} from './fixtures'
import { transactions as ledgerTransactions } from './ledgerFixtures'
import {
    bankBins,
    banks,
    brands,
    contractedBankAccounts,
    corporates,
} from './masterFixtures'
import {
    callRequests,
    contacts,
    feedbacks,
    vposApplies,
} from './supportFixtures'
import {
    notificationTemplateConfigs,
    notificationTemplates,
    templateParameters,
} from './templateFixtures'

function page<T>(items: T[]) {
    return {
        hasNextPage: false,
        itemCount: items.length,
        items,
        maxPageCount: 1,
        pageIndex: 1,
    }
}

describe('fixtures against the generated response schemas', () => {
    it.each([
        ['profile', zEmployeeUserGetUserProfileResponse, employeeProfile],
        ['brand profile', zBrandUserGetUserProfileResponse, brandProfile],
        [
            'notifications',
            zCommonNotificationGetNotificationsResponse,
            page(notifications),
        ],
        ['dashboard', zEmployeeReportGetDashboardInfoResponse, dashboardInfo],
        ['customers', zEmployeeCustomerGetCustomersResponse, page(customers)],
        [
            'customer detail',
            zEmployeeCustomerGetCustomerByIdResponse,
            customerDetail(customers[0]!),
        ],
        ['accounts', zEmployeeAccountGetAccountsResponse, page(accounts)],
        [
            'currencies',
            zEmployeeCurrencyGetCurrenciesResponse,
            page(currencies),
        ],
        [
            'reference codes',
            zEmployeeReferenceCodeGetReferenceCodesResponse,
            page(referenceCodes),
        ],
        ['feedbacks', zEmployeeFeedbackGetFeedbacksResponse, page(feedbacks)],
        [
            'call requests',
            zEmployeeCallRequestGetCallRequestsResponse,
            page(callRequests),
        ],
        [
            'VPOS applications',
            zEmployeeVposApplyGetVposAppliesResponse,
            page(vposApplies),
        ],
        ['FAQ detail', zEmployeeFaqGetFaqByIdResponse, faqs[0]],
        [
            'SMS template detail',
            zEmployeeSmsTemplateGetSmsTemplateByIdResponse,
            smsTemplates[0],
        ],
        [
            'feedback template detail',
            zEmployeeFeedbackTemplateGetFeedbackTemplateByIdResponse,
            feedbackTemplates[0],
        ],
        ['role detail', zEmployeeRoleGetRoleByIdResponse, roles[0]],
        [
            'permission groups',
            zEmployeeRoleGetPermissionsResponse,
            permissionGroups,
        ],
        [
            'employee detail',
            zEmployeeEmployeeGetEmployeeByIdResponse,
            employees[0],
        ],
        [
            'template parameter detail',
            zEmployeeTemplateParameterGetTemplateParameterByIdResponse,
            templateParameters[0],
        ],
        [
            'notification config detail',
            zEmployeeNotificationTemplateConfigGetNotificationTemplateConfigByIdResponse,
            notificationTemplateConfigs[0],
        ],
        [
            'notification template detail',
            zEmployeeNotificationTemplateGetNotificationTemplateByIdResponse,
            notificationTemplates[0],
        ],
        ['bank detail', zEmployeeBankGetBankByIdResponse, banks[0]],
        [
            'bank BIN detail',
            zEmployeeBankBinGetBankBinByIdResponse,
            bankBins[0],
        ],
        [
            'contracted account detail',
            zEmployeeContractedBankAccountGetContractedBankAccountByIdResponse,
            contractedBankAccounts[0],
        ],
        ['brand detail', zEmployeeBrandGetBrandByIdResponse, brands[0]],
        [
            'corporate detail',
            zEmployeeCorporateGetCorporateByIdResponse,
            corporates[0],
        ],
        [
            'transactions',
            zEmployeeTransactionGetTransactionsResponse,
            page(ledgerTransactions),
        ],
        [
            'organization category detail',
            zEmployeeOrganizationCategoryGetOrganizationCategoryByIdResponse,
            organizationCategories[0],
        ],
        [
            'organization detail',
            zEmployeeOrganizationGetOrganizationByIdResponse,
            organizations[0],
        ],
        [
            'card type detail',
            zEmployeeCardTypeGetCardTypeByIdResponse,
            cardTypes[0],
        ],
        ['contacts', zEmployeeContactGetContactsResponse, page(contacts)],
        [
            'customer profile',
            zCustomerUserGetUserProfileResponse,
            customerProfile,
        ],
        [
            'customer accounts',
            zCustomerAccountGetAccountsResponse,
            customerAccounts,
        ],
        [
            'account summary',
            zCustomerAccountGetAccountSummaryResponse,
            accountSummary,
        ],
        [
            'customer transactions',
            zCustomerTransactionGetTransactionsResponse,
            page(transactions),
        ],
        [
            'customer cashbacks',
            zCustomerCashbackGetCashbacksResponse,
            page(cashbacks),
        ],
        ['card detail', zCustomerCardGetCardByIdResponse, cards[0]],
        ['cards', cardsResponseSchema, page(cards)],
        ['limits and fees', limitsResponseSchema, accountLimits],
    ])('%s', async (_name, schema, fixture) => {
        await expect(schema.parseAsync(fixture)).resolves.toBeDefined()
    })
})
