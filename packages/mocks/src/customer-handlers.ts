import { http, type HttpHandler } from 'msw'

import type { MockApiState } from './state'

import { accountHandlers } from './account-handlers'
import { bankHandlers } from './bank-handlers'
import {
    accountLimits,
    accountSummary,
    cashbacks,
    customerAccounts,
    customerProfile,
    DEFAULT_ACCOUNT_ID,
    faqs,
    receiptOf,
    transactions,
} from './customer-fixtures'
import { type Guarded, notFound, pageOf, type Path } from './helpers'
import { requestHandlers } from './request-handlers'
import { rewardsHandlers } from './rewards-handlers'
import { supportCustomerHandlers } from './support-customer-handlers'
import { transferHandlers } from './transfer-handlers'

export function customerHandlers(
    path: Path,
    guarded: Guarded,
    state: MockApiState
): HttpHandler[] {
    return [
        ...transferHandlers(path, guarded),
        ...requestHandlers(path, guarded),
        ...supportCustomerHandlers(path, guarded, state),
        ...bankHandlers(path, guarded),
        ...rewardsHandlers(path, guarded),
        ...accountHandlers(path, guarded),
        http.get(path('/Customer/Users/Profile'), () =>
            guarded(() => customerProfile)
        ),
        http.get(path('/Customer/Accounts'), () =>
            guarded(() => customerAccounts)
        ),
        http.get(path('/Customer/Accounts/Summary'), () =>
            guarded(() => accountSummary)
        ),
        http.get(path('/Customer/Accounts/Default/Limits'), () =>
            guarded(() => accountLimits)
        ),
        http.get(path('/Customer/Cashbacks'), ({ request }) =>
            guarded(() => pageOf(cashbacks, request))
        ),
        http.get(path('/Customer/Transactions/Receipt/:id'), ({ params }) => {
            const found = transactions.find(item => item.id === params.id)
            return found ? guarded(() => receiptOf(found)) : notFound()
        }),
        http.get(path('/Customer/Transactions/:id'), ({ params }) => {
            const found = transactions.find(item => item.id === params.id)
            return found ? guarded(() => found) : notFound()
        }),
        http.get(path('/Customer/Faqs'), () => guarded(() => faqs)),
        http.get(path('/Customer/Transactions'), ({ request }) =>
            guarded(() => pageOf(matchingTransactions(request), request))
        ),
    ]
}

function matchingTransactions(request: Request) {
    const query = new URL(request.url).searchParams
    if (query.get('AccountId') !== DEFAULT_ACCOUNT_ID) return []
    const search = (query.get('SearchQuery') ?? '').toLowerCase()
    const type = query.get('TransactionType')
    const sign = query.get('Sign')
    const start = query.get('StartDate')
    const end = query.get('EndDate')
    return transactions.filter(
        item =>
            `${item.title}${item.description ?? ''}`
                .toLowerCase()
                .includes(search) &&
            (type === null || item.type === Number(type)) &&
            (sign === null || item.amount < 0 === (sign === '-')) &&
            (start === null || item.date >= new Date(start).toISOString()) &&
            (end === null || item.date <= new Date(end).toISOString())
    )
}
