import type { HttpHandler } from 'msw'

import type { Guarded, Path } from './helpers'
import type { MockApiState } from './state'

import { collectionHandlers, contains, matchesNumber } from './collection'

export function ledgerHandlers(
    path: Path,
    guarded: Guarded,
    state: MockApiState
): HttpHandler[] {
    return collectionHandlers({
        commit: rows => (state.transactions = rows),
        guarded,
        matches: (row, query) =>
            row.accountId === query.get('AccountId') &&
            contains(row.description, query.get('SearchQuery')) &&
            matchesNumber(row.type, query.get('TransactionType')),
        path,
        route: '/Employee/Transactions',
        rows: () => state.transactions,
    })
}
