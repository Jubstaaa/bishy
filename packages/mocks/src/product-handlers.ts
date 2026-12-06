import type { EmployeeCreateProductModel } from '@bishy/api'
import type { HttpHandler } from 'msw'

import { http } from 'msw'

import type { Guarded, Path } from './helpers'
import type { MockApiState } from './state'

import {
    collectionHandlers,
    contains,
    matchesNumber,
    withDefaultLanguage,
} from './collection'
import { pageOf } from './helpers'

const NEW_IMAGE = { large: 'https://cdn.bishy.example/new-product.png' }

export function productHandlers(
    path: Path,
    guarded: Guarded,
    state: MockApiState
): HttpHandler[] {
    return [
        http.get(path('/Employee/Products/PurchaseHistories'), ({ request }) =>
            guarded(() => {
                const customerId = new URL(request.url).searchParams.get(
                    'CustomerId'
                )
                return pageOf(
                    state.purchaseHistories.filter(
                        row =>
                            customerId === null || row.customerId === customerId
                    ),
                    request
                )
            })
        ),
        ...collectionHandlers(
            {
                build: (body: EmployeeCreateProductModel, id) => ({
                    amount: body.amount,
                    code: body.code,
                    createDate: new Date().toISOString(),
                    id,
                    localizations: body.localizations.map(item => ({
                        createDate: new Date().toISOString(),
                        darkImageUrl: NEW_IMAGE,
                        description: item.description,
                        id: crypto.randomUUID(),
                        languageCode: item.languageCode,
                        lightImageUrl: NEW_IMAGE,
                        name: item.name,
                        status: item.status,
                    })),
                    status: body.status,
                    type: body.type,
                }),
                commit: rows => (state.products = rows),
                guarded,
                matches: (row, query) => {
                    const own = withDefaultLanguage(row.localizations)
                    return (
                        contains(own.name, query.get('NameQuery')) &&
                        contains(
                            own.description,
                            query.get('DescriptionQuery')
                        ) &&
                        contains(row.code, query.get('CodeQuery')) &&
                        matchesNumber(row.type, query.get('ProductType')) &&
                        matchesNumber(row.status, query.get('Status'))
                    )
                },
                path,
                route: '/Employee/Products',
                rows: () => state.products,
                toListItem: row => {
                    const own = withDefaultLanguage(row.localizations)
                    return {
                        amount: row.amount,
                        code: row.code,
                        createDate: row.createDate,
                        darkImageUrl: own.darkImageUrl,
                        description: own.description,
                        id: row.id,
                        lightImageUrl: own.lightImageUrl,
                        name: own.name,
                        status: row.status,
                        type: row.type,
                    }
                },
            },
            ['create', 'remove', 'update']
        ),
    ]
}
