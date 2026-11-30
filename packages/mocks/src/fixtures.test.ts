import {
    zBrandUserGetUserProfileResponse,
    zCommonNotificationGetNotificationsResponse,
    zEmployeeAccountGetAccountsResponse,
    zEmployeeCurrencyGetCurrenciesResponse,
    zEmployeeCustomerGetCustomerByIdResponse,
    zEmployeeCustomerGetCustomersResponse,
    zEmployeeReferenceCodeGetReferenceCodesResponse,
    zEmployeeReportGetDashboardInfoResponse,
    zEmployeeUserGetUserProfileResponse,
} from '@bishy/api/schemas'
import { describe, expect, it } from 'vitest'

import { brandProfile, notifications } from './brandFixtures'
import {
    accounts,
    currencies,
    customerDetail,
    customers,
    dashboardInfo,
    employeeProfile,
    referenceCodes,
} from './fixtures'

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
    ])('%s', async (_name, schema, fixture) => {
        await expect(schema.parseAsync(fixture)).resolves.toBeDefined()
    })
})
