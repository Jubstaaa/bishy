import type { EmployeeGetReferenceCodesViewModel } from '@bishy/api'

import { http, type HttpHandler, HttpResponse } from 'msw'

import {
    accounts,
    currencies,
    customerDetail,
    customers,
    dashboardInfo,
    employeeProfile,
    OTP_CODE,
    referenceCodes,
    WRONG_PASSWORD,
} from './fixtures'

const DEFAULT_PAGE_SIZE = 20

export interface MockApi {
    handlers: HttpHandler[]
    reset: () => void
    state: MockApiState
}

export interface MockApiState {
    accessExpired: boolean
    permissions: string[]
    referenceCodes: EmployeeGetReferenceCodesViewModel[]
    refreshable: boolean
    signedIn: boolean
}

type Path = (suffix: string) => string

interface Row {
    createDate: string
}

export function createMockApi(baseUrl: string): MockApi {
    const initialState = (): MockApiState => ({
        accessExpired: false,
        permissions: [...employeeProfile.permissions],
        referenceCodes: [...referenceCodes],
        refreshable: true,
        signedIn: false,
    })
    const state = initialState()
    const path: Path = suffix => `${baseUrl}${suffix}`
    const guarded = (body: () => object): Response =>
        state.signedIn && !state.accessExpired
            ? HttpResponse.json(body())
            : new HttpResponse(null, { status: 401 })

    return {
        handlers: [
            ...authHandlers(path, state),
            ...employeeHandlers(path, guarded, state),
            ...referenceCodeHandlers(path, state),
        ],
        reset: () => {
            Object.assign(state, initialState())
        },
        state,
    }
}

function authHandlers(path: Path, state: MockApiState): HttpHandler[] {
    const token = (type: number) => ({
        expireDate: '2030-01-01T00:00:00Z',
        refreshTokenExpireDate: '2030-01-08T00:00:00Z',
        timezone: 'Europe/Istanbul',
        type,
    })
    return [
        http.post(path('/Auth/Login'), async ({ request }) => {
            const body = (await request.json()) as { password: string }
            return body.password === WRONG_PASSWORD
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
        http.post(path('/Auth/Cookie/RefreshToken'), () => {
            if (!state.refreshable || !state.signedIn)
                return new HttpResponse(null, { status: 401 })
            state.accessExpired = false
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
    guarded: (body: () => object) => Response,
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
        http.get(path('/Employee/Currencies'), ({ request }) =>
            guarded(() => paginate(currencies, request))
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

function notFound(): Response {
    return HttpResponse.json({ error: 'Kayıt bulunamadı.' }, { status: 404 })
}

function paginate<T extends Row>(items: T[], request: Request) {
    const query = new URL(request.url).searchParams
    const pageIndex = Number(query.get('PageIndex') ?? 1)
    const pageSize = Number(query.get('PageSize') ?? DEFAULT_PAGE_SIZE)
    const direction = query.get('IsDescending') === 'true' ? -1 : 1
    const sorted =
        query.get('SortBy')?.toLowerCase() === 'createdate'
            ? [...items].sort(
                  (a, b) => direction * a.createDate.localeCompare(b.createDate)
              )
            : items
    const start = (pageIndex - 1) * pageSize
    return {
        hasNextPage: start + pageSize < sorted.length,
        itemCount: sorted.length,
        items: sorted.slice(start, start + pageSize),
        maxPageCount: Math.ceil(sorted.length / pageSize),
        pageIndex,
    }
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
