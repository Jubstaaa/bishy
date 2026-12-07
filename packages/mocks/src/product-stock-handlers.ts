import type {
    EmployeeCreateProductStockModel,
    EmployeeUpdateProductStockModel,
} from '@bishy/api'
import type { HttpHandler } from 'msw'

import { DeliveryStatus, EntityStatus } from '@bishy/api'
import { http, HttpResponse } from 'msw'

import type { Guarded, Path } from './helpers'
import type { ProductStockRow } from './product-fixtures'
import type { MockApiState } from './state'

import { collectionHandlers, contains, matchesNumber } from './collection'
import { notFound } from './helpers'

const ROUTE = '/Employee/ProductStocks'

export function productStockHandlers(
    path: Path,
    guarded: Guarded,
    state: MockApiState
): HttpHandler[] {
    const done = () => guarded(() => null)
    return [
        http.delete(path(`${ROUTE}/Product`), ({ request }) => {
            const query = new URL(request.url).searchParams
            const productId = query.get('ProductId')
            const code = query.get('CodeQuery')
            state.productStocks = state.productStocks.filter(
                row =>
                    row.customerId !== undefined ||
                    (productId !== null && row.productId !== productId) ||
                    !contains(row.productCode, code)
            )
            return done()
        }),
        http.post(path(`${ROUTE}/Excel`), () => done()),
        http.post(path(ROUTE), async ({ request }) => {
            const body =
                (await request.json()) as EmployeeCreateProductStockModel
            const product = state.products.find(
                row => row.id === body.productId
            )
            if (!product) return notFound()
            const created = Array.from({ length: body.amount }, () =>
                stockOf(product.id, product.code)
            )
            state.productStocks = [...created, ...state.productStocks]
            return done()
        }),
        http.put(path(`${ROUTE}/:id`), async ({ params, request }) => {
            const found = state.productStocks.find(row => row.id === params.id)
            if (!found) return notFound()
            const body =
                (await request.json()) as EmployeeUpdateProductStockModel
            Object.assign(found, {
                productId: body.productId,
                status: body.status,
                ...(body.value ? { value: body.value } : {}),
            })
            return new HttpResponse(null, { status: 204 })
        }),
        ...collectionHandlers(
            {
                commit: rows => (state.productStocks = rows),
                guarded,
                matches: (row, query) =>
                    contains(row.productName, query.get('ProductNameQuery')) &&
                    contains(row.productCode, query.get('ProductCodeQuery')) &&
                    contains(row.value, query.get('ValueQuery')) &&
                    matchesNumber(
                        row.deliveryStatus,
                        query.get('DeliveryStatus')
                    ) &&
                    matchesNumber(row.status, query.get('Status')),
                path,
                route: ROUTE,
                rows: () => state.productStocks,
            },
            ['remove']
        ),
    ]
}

function stockOf(productId: string, productCode: string): ProductStockRow {
    return {
        createDate: new Date().toISOString(),
        deliveryStatus: DeliveryStatus.NONE,
        id: crypto.randomUUID(),
        productCode,
        productDarkImageUrl: {},
        productId,
        productLightImageUrl: {},
        productName: productCode,
        status: EntityStatus.ACTIVE,
    }
}
