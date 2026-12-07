import type { EmployeeGetReferenceCodesViewModel } from '@bishy/api'

import { http, type HttpHandler, HttpResponse } from 'msw'

import type { MockApiState } from './state'

import { employees, roles } from './access-fixtures'
import { accessHandlers } from './access-handlers'
import {
    cashbackRows,
    currencyRows,
    fortuneWheels,
    splashes,
} from './app-content-fixtures'
import { appContentHandlers } from './app-content-handlers'
import { notifications } from './brand-fixtures'
import { brandHandlers } from './brand-handlers'
import { campaignHandlers } from './campaign-handlers'
import {
    cardTypes,
    organizationCategories,
    organizations,
} from './catalog-fixtures'
import { catalogHandlers } from './catalog-handlers'
import { communicationHandlers } from './communication-handlers'
import { faqs, feedbackTemplates, smsTemplates } from './content-fixtures'
import { contentHandlers } from './content-handlers'
import { cards } from './customer-fixtures'
import { customerHandlers } from './customer-handlers'
import { customerTabsHandlers } from './customer-tabs-handlers'
import { depositHandlers } from './deposit-handlers'
import {
    accounts,
    customerDetail,
    customers,
    dashboardInfo,
    employeeProfile,
    OTP_CODE,
    referenceCodes,
} from './fixtures'
import { forgotHandlers } from './forgot-handlers'
import {
    type Guarded,
    isWrongSecret,
    notFound,
    paginate,
    type Path,
} from './helpers'
import {
    bankAccounts,
    bankCards,
    customerCardTypes,
} from './instrument-fixtures'
import { instrumentHandlers } from './instrument-handlers'
import { transactions } from './ledger-fixtures'
import { ledgerHandlers } from './ledger-handlers'
import { logHandlers } from './log-handlers'
import {
    bankBins,
    banks,
    brands,
    contractedBankAccounts,
    corporates,
} from './master-fixtures'
import { bankHandlers, partyHandlers } from './master-handlers'
import { metalHandlers } from './metal-handlers'
import {
    productRows,
    productStockRows,
    purchaseHistoryRows,
} from './product-fixtures'
import { productHandlers } from './product-handlers'
import { productStockHandlers } from './product-stock-handlers'
import { reportHandlers } from './report-handlers'
import {
    changelogStoryRows,
    storyCategoryRows,
    storyRows,
} from './story-fixtures'
import { storyHandlers } from './story-handlers'
import { customerFeedbacks } from './support-customer-fixtures'
import {
    callRequests,
    contacts,
    feedbacks,
    vposApplies,
} from './support-fixtures'
import { supportHandlers } from './support-handlers'
import {
    notificationTemplateConfigs,
    notificationTemplates,
    templateParameters,
} from './template-fixtures'
import { templateHandlers } from './template-handlers'

export type { MockApiState } from './state'

export interface MockApi {
    handlers: HttpHandler[]
    reset: () => void
    state: MockApiState
}

const FAR_EXPIRE_DATE = '2030-01-01T00:00:00Z'

export function createMockApi(baseUrl: string): MockApi {
    const initialState = (): MockApiState => ({
        accessExpired: false,
        bankBins: structuredClone(bankBins),
        banks: structuredClone(banks),
        brands: structuredClone(brands),
        callRequested: false,
        callRequests: structuredClone(callRequests),
        cardTypes: structuredClone(cardTypes),
        cashbacks: structuredClone(cashbackRows),
        changelogStories: structuredClone(changelogStoryRows),
        communication: { email: true, sms: false },
        contacts: structuredClone(contacts),
        contractedBankAccounts: structuredClone(contractedBankAccounts),
        corporates: structuredClone(corporates),
        currencies: structuredClone(currencyRows),
        customerBankAccounts: structuredClone(bankAccounts),
        customerBankCards: structuredClone(bankCards),
        customerCards: structuredClone(cards),
        customerCardTypes: structuredClone(customerCardTypes),
        customerFeedbacks: structuredClone(customerFeedbacks),
        employees: structuredClone(employees),
        expireDate: FAR_EXPIRE_DATE,
        faqs: structuredClone(faqs),
        feedbacks: structuredClone(feedbacks),
        feedbackTemplates: structuredClone(feedbackTemplates),
        fortuneWheels: structuredClone(fortuneWheels),
        notifications: structuredClone(notifications),
        notificationTemplateConfigs: structuredClone(
            notificationTemplateConfigs
        ),
        notificationTemplates: structuredClone(notificationTemplates),
        organizationCategories: structuredClone(organizationCategories),
        organizations: structuredClone(organizations),
        passwordRequired: false,
        permissions: [...employeeProfile.permissions],
        products: structuredClone(productRows),
        productStocks: structuredClone(productStockRows),
        purchaseHistories: structuredClone(purchaseHistoryRows),
        referenceCodes: [...referenceCodes],
        refreshable: true,
        refreshCalls: [],
        refreshStatus: undefined,
        roles: structuredClone(roles),
        signedIn: false,
        smsTemplates: structuredClone(smsTemplates),
        splashes: structuredClone(splashes),
        stories: structuredClone(storyRows),
        storyCategories: structuredClone(storyCategoryRows),
        templateParameters: structuredClone(templateParameters),
        transactions: structuredClone(transactions),
        vposApplies: structuredClone(vposApplies),
    })
    const state = initialState()
    const path: Path = suffix => `${baseUrl}${suffix}`
    const guarded: Guarded = body =>
        state.signedIn && !state.accessExpired
            ? HttpResponse.json(body())
            : new HttpResponse(null, { status: 401 })

    return {
        handlers: [
            ...authHandlers(path, state),
            ...customerTabsHandlers(path, guarded),
            ...forgotHandlers(path),
            ...employeeHandlers(path, guarded, state),
            ...brandHandlers(path, guarded, state),
            ...instrumentHandlers(path, guarded, state),
            ...customerHandlers(path, guarded, state),
            ...depositHandlers(path, guarded),
            ...metalHandlers(path, guarded),
            ...communicationHandlers(path, guarded, state),
            ...referenceCodeHandlers(path, state),
            ...supportHandlers(path, guarded, state),
            ...contentHandlers(path, guarded, state),
            ...accessHandlers(path, guarded, state),
            ...ledgerHandlers(path, guarded, state),
            ...catalogHandlers(path, guarded, state),
            ...templateHandlers(path, guarded, state),
            ...bankHandlers(path, guarded, state),
            ...partyHandlers(path, guarded, state),
            ...logHandlers(path, guarded),
            ...reportHandlers(path, guarded),
            ...appContentHandlers(path, guarded, state),
            ...storyHandlers(path, guarded, state),
            ...productHandlers(path, guarded, state),
            ...productStockHandlers(path, guarded, state),
            ...campaignHandlers(path, guarded),
        ],
        reset: () => {
            Object.assign(state, initialState())
        },
        state,
    }
}

function authHandlers(path: Path, state: MockApiState): HttpHandler[] {
    const token = (type: number) => ({
        expireDate: state.expireDate,
        refreshTokenExpireDate: '2030-01-08T00:00:00Z',
        timezone: 'Europe/Istanbul',
        type,
        unauthorizedAttempts: [],
    })
    return [
        http.post(path('/Auth/Login'), async ({ request }) => {
            const body = (await request.json()) as { password: string }
            return isWrongSecret(body.password)
                ? HttpResponse.json(
                      { error: 'Kullanıcı adı veya şifre hatalı.' },
                      { status: 400 }
                  )
                : HttpResponse.json(token(1))
        }),
        http.post(path('/Auth/Login/Verify'), async ({ request }) => {
            const body = (await request.json()) as { otpCode: string }
            if (body.otpCode !== OTP_CODE)
                return HttpResponse.json(
                    { error: 'Doğrulama kodu hatalı.' },
                    { status: 400 }
                )
            state.signedIn = true
            state.accessExpired = false
            return HttpResponse.json(token(0))
        }),
        http.post(path('/Auth/Cookie/RefreshToken'), async ({ request }) => {
            const { password } = (await request.json().catch(() => ({}))) as {
                password?: string
            }
            state.refreshCalls.push(password)
            const refused = refreshRefusal(state, password)
            if (refused) return refused
            state.accessExpired = false
            state.passwordRequired = false
            state.expireDate = FAR_EXPIRE_DATE
            return HttpResponse.json(token(0))
        }),
        http.post(path('/Auth/Cookie/Logout'), () => {
            state.signedIn = false
            return new HttpResponse(null, { status: 204 })
        }),
    ]
}

function employeeHandlers(
    path: Path,
    guarded: Guarded,
    state: MockApiState
): HttpHandler[] {
    return [
        http.get(path('/Employee/Users/Profile'), () =>
            guarded(() => ({
                ...employeeProfile,
                permissions: state.permissions,
            }))
        ),
        http.get(path('/Employee/Reports/Dashboard'), () =>
            guarded(() => dashboardInfo)
        ),
        http.get(path('/Employee/Customers'), ({ request }) =>
            guarded(() =>
                paginate(
                    customers.filter(customer =>
                        matchesCustomer(customer, request)
                    ),
                    request
                )
            )
        ),
        http.get(path('/Employee/Customers/:id'), ({ params }) => {
            const customer = customers.find(item => item.id === params.id)
            return customer
                ? guarded(() => customerDetail(customer))
                : notFound()
        }),
        http.put(
            path('/Employee/Customers/:id'),
            () => new HttpResponse(null, { status: 204 })
        ),
        http.get(path('/Employee/Accounts'), ({ request }) =>
            guarded(() => paginate(accounts, request))
        ),
        http.get(path('/Employee/Accounts/:id'), ({ params }) => {
            const account = accounts.find(item => item.id === params.id)
            return account
                ? guarded(() => ({
                      ...account,
                      currencyId: account.currency.id,
                  }))
                : notFound()
        }),
    ]
}

function matchesCustomer(
    customer: { email: string; name: string; status: number; surname: string },
    request: Request
): boolean {
    const query = new URL(request.url).searchParams
    const fullName = (query.get('FullNameQuery') ?? '').toLowerCase()
    const status = query.get('Status')
    return (
        `${customer.name} ${customer.surname}`
            .toLowerCase()
            .includes(fullName) &&
        customer.email.includes(query.get('EmailQuery') ?? '') &&
        (status === null || customer.status === Number(status))
    )
}

function referenceCodeHandlers(path: Path, state: MockApiState): HttpHandler[] {
    const find = (id: unknown) =>
        state.referenceCodes.find(item => item.id === id)
    return [
        http.get(path('/Employee/ReferenceCodes'), ({ request }) => {
            const code = (
                new URL(request.url).searchParams.get('CodeQuery') ?? ''
            ).toLowerCase()
            return HttpResponse.json(
                paginate(
                    state.referenceCodes.filter(item =>
                        item.code.toLowerCase().includes(code)
                    ),
                    request
                )
            )
        }),
        http.get(path('/Employee/ReferenceCodes/:id'), ({ params }) => {
            const found = find(params.id)
            return found ? HttpResponse.json(found) : notFound()
        }),
        http.post(path('/Employee/ReferenceCodes'), async ({ request }) => {
            const body =
                (await request.json()) as Partial<EmployeeGetReferenceCodesViewModel>
            const id = crypto.randomUUID()
            state.referenceCodes.unshift({
                code: '',
                createDate: new Date().toISOString(),
                id,
                isDefault: false,
                referredAmount: 0,
                referrerAmount: 0,
                status: 0,
                userId: '',
                ...body,
            })
            return HttpResponse.json(id)
        }),
        http.put(
            path('/Employee/ReferenceCodes/:id'),
            async ({ params, request }) => {
                const found = find(params.id)
                if (!found) return notFound()
                Object.assign(found, await request.json())
                return new HttpResponse(null, { status: 204 })
            }
        ),
        http.delete(path('/Employee/ReferenceCodes/:id'), ({ params }) => {
            state.referenceCodes = state.referenceCodes.filter(
                item => item.id !== params.id
            )
            return new HttpResponse(null, { status: 204 })
        }),
    ]
}

function refreshRefusal(
    state: MockApiState,
    password: string | undefined
): Response | undefined {
    if (state.refreshStatus !== undefined)
        return new HttpResponse(null, { status: state.refreshStatus })
    if (!state.refreshable || !state.signedIn)
        return new HttpResponse(null, { status: 401 })
    if (password === undefined && state.passwordRequired)
        return HttpResponse.json({ error: 'Şifre gerekli.' }, { status: 400 })
    if (password !== undefined && isWrongSecret(password))
        return HttpResponse.json(
            { error: 'Şifre veya PIN hatalı.' },
            { status: 400 }
        )
    return undefined
}
