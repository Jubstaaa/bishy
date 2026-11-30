import { http, type HttpHandler, HttpResponse } from 'msw'

import type { MockApiState } from './state'

import { type Guarded, notFound, pageOf, type Path } from './helpers'

const NO_CONTENT = () => new HttpResponse(null, { status: 204 })

export function instrumentHandlers(
    path: Path,
    guarded: Guarded,
    state: MockApiState
): HttpHandler[] {
    return [
        ...cardHandlers(path, guarded, state),
        ...bankAccountHandlers(path, guarded, state),
        ...bankCardHandlers(path, guarded, state),
    ]
}

function bankAccountHandlers(
    path: Path,
    guarded: Guarded,
    state: MockApiState
): HttpHandler[] {
    const find = (id: unknown) =>
        state.customerBankAccounts.find(account => account.id === id)
    return [
        http.get(path('/Customer/BankAccounts'), ({ request }) =>
            guarded(() => pageOf(state.customerBankAccounts, request))
        ),
        http.post(path('/Customer/BankAccounts'), async ({ request }) => {
            const body = (await request.json()) as {
                iban: string
                name: string
            }
            const id = crypto.randomUUID()
            state.customerBankAccounts.push({
                bankName: 'Garanti BBVA',
                createDate: new Date().toISOString(),
                darkImageUrl: {},
                lightImageUrl: {},
                status: 0,
                ...body,
                id,
            })
            return guarded(() => id)
        }),
        http.get(path('/Customer/BankAccounts/:id'), ({ params }) => {
            const account = find(params.id)
            return account ? guarded(() => account) : notFound()
        }),
        http.put(
            path('/Customer/BankAccounts/:id'),
            async ({ params, request }) => {
                const account = find(params.id)
                if (!account) return notFound()
                Object.assign(account, await request.json())
                return NO_CONTENT()
            }
        ),
        http.delete(path('/Customer/BankAccounts/:id'), ({ params }) => {
            state.customerBankAccounts = state.customerBankAccounts.filter(
                account => account.id !== params.id
            )
            return NO_CONTENT()
        }),
    ]
}

function bankCardHandlers(
    path: Path,
    guarded: Guarded,
    state: MockApiState
): HttpHandler[] {
    const find = (id: unknown) =>
        state.customerBankCards.find(card => card.id === id)
    return [
        http.get(path('/Customer/BankCards'), ({ request }) =>
            guarded(() => pageOf(state.customerBankCards, request))
        ),
        http.post(path('/Customer/BankCards'), async ({ request }) => {
            const { name, number } = (await request.json()) as {
                name: string
                number: string
            }
            const id = crypto.randomUUID()
            state.customerBankCards.push({
                createDate: new Date().toISOString(),
                darkImageUrl: {},
                id,
                lightImageUrl: {},
                name,
                number,
                status: 0,
            })
            return guarded(() => id)
        }),
        http.get(path('/Customer/BankCards/:id'), ({ params }) => {
            const card = find(params.id)
            return card ? guarded(() => card) : notFound()
        }),
        http.put(
            path('/Customer/BankCards/:id'),
            async ({ params, request }) => {
                const card = find(params.id)
                if (!card) return notFound()
                card.name = ((await request.json()) as { name: string }).name
                return NO_CONTENT()
            }
        ),
        http.delete(path('/Customer/BankCards/:id'), ({ params }) => {
            state.customerBankCards = state.customerBankCards.filter(
                card => card.id !== params.id
            )
            return NO_CONTENT()
        }),
    ]
}

function cardHandlers(
    path: Path,
    guarded: Guarded,
    state: MockApiState
): HttpHandler[] {
    const find = (id: unknown) =>
        state.customerCards.find(card => card.id === id)
    return [
        http.get(path('/Customer/Cards'), ({ request }) =>
            guarded(() => pageOf(state.customerCards, request))
        ),
        http.get(path('/Customer/CardTypes'), ({ request }) =>
            guarded(() => pageOf(state.customerCardTypes, request))
        ),
        http.post(path('/Customer/Cards/Activation'), () =>
            guarded(() => ({}))
        ),
        http.post(path('/Customer/Cards'), async ({ request }) => {
            const { cardTypeId } = (await request.json()) as {
                cardTypeId: string
            }
            const type = state.customerCardTypes.find(
                item => item.id === cardTypeId
            )
            if (!type) return notFound()
            const id = crypto.randomUUID()
            state.customerCards.push({
                createDate: new Date().toISOString(),
                cvv: '000',
                holder: 'ELIF YILMAZ',
                id,
                imageUrl: {},
                isActive: true,
                isBlocked: false,
                isVirtual: type.isVirtual,
                limit: 0,
                month: '01',
                name: type.name,
                number: '5400000000009999',
                status: 0,
                useContactlessPayment: !type.isVirtual,
                useOnlinePayment: true,
                year: '31',
            })
            return guarded(() => id)
        }),
        http.get(path('/Customer/Cards/:id'), ({ params }) => {
            const card = find(params.id)
            return card ? guarded(() => card) : notFound()
        }),
        http.put(
            path('/Customer/Cards/AuthSettings/:id'),
            async ({ params, request }) => {
                const card = find(params.id)
                if (!card) return notFound()
                Object.assign(card, await request.json())
                return guarded(() => ({}))
            }
        ),
        http.put(path('/Customer/Cards/Status/:id'), ({ params, request }) => {
            const card = find(params.id)
            if (!card) return notFound()
            card.isActive =
                new URL(request.url).searchParams.get('status') === 'true'
            return guarded(() => ({}))
        }),
        http.put(
            path('/Customer/Cards/ReportLostOrStolen/:id'),
            ({ params }) => {
                const card = find(params.id)
                if (!card) return notFound()
                card.isBlocked = true
                card.isActive = false
                return guarded(() => ({}))
            }
        ),
    ]
}
