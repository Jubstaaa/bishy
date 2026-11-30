import type {
    CustomerCreateFiatTransferWithTransferRequestViewModel,
    CustomerCreateTransferRequestViewModel,
    CustomerGetIncomingTransferRequestsViewModel,
    CustomerUpdateTransferRequestAmountViewModel,
} from '@bishy/api'

import { http, type HttpHandler } from 'msw'

import { TRY_CURRENCY } from './fixtures'
import { type Guarded, notFound, pageOf, type Path } from './helpers'

export const INCOMING_REQUEST_ID = 'e1000000-0000-4000-8000-000000000001'
const SENT_REQUEST_ID = 'e1000000-0000-4000-8000-000000000002'
const EXPIRES = '2030-01-01T00:00:00Z'

const incoming: CustomerGetIncomingTransferRequestsViewModel = {
    amount: 250,
    currency: TRY_CURRENCY,
    date: '2026-11-27T10:00:00Z',
    description: 'Akşam yemeği',
    id: INCOMING_REQUEST_ID,
    imageUrl: {},
    name: 'Mehmet',
    surname: 'Kaya',
}

const sent = {
    ...incoming,
    id: SENT_REQUEST_ID,
    name: 'Ayşe',
    surname: 'Demir',
}

export function requestHandlers(path: Path, guarded: Guarded): HttpHandler[] {
    return [
        http.get(path('/Customer/TransferRequests/Incoming'), ({ request }) =>
            guarded(() => pageOf([incoming], request))
        ),
        http.get(path('/Customer/TransferRequests/:id'), ({ params }) =>
            params.id === INCOMING_REQUEST_ID
                ? guarded(() => incoming)
                : notFound()
        ),
        http.get(path('/Customer/TransferRequests'), ({ request }) =>
            guarded(() => pageOf([sent], request))
        ),
        http.post(path('/Customer/TransferRequests/Request'), () =>
            guarded((): CustomerCreateTransferRequestViewModel => ({
                createDate: EXPIRES,
                currency: TRY_CURRENCY,
                imageUrl: {},
                name: 'Ayşe',
                status: 0,
                surname: 'Demir',
                token: 'request-token',
            }))
        ),
        http.put(
            path('/Customer/TransferRequests/Amount'),
            async ({ request }) => {
                const { amount, description } = (await request.json()) as {
                    amount: number
                    description?: string
                }
                return guarded(
                    (): CustomerUpdateTransferRequestAmountViewModel => ({
                        amount,
                        canAddAsFriend: false,
                        createDate: EXPIRES,
                        currency: TRY_CURRENCY,
                        description: description ?? null,
                        imageUrl: {},
                        name: 'Ayşe',
                        point: 0,
                        status: 0,
                        surname: 'Demir',
                        token: 'request-token',
                    })
                )
            }
        ),
        http.put(path('/Customer/TransferRequests/Complete'), () =>
            guarded(() => ({}))
        ),
        http.put(path('/Customer/TransferRequests/Cancel/:id'), ({ params }) =>
            params.id === SENT_REQUEST_ID ? guarded(() => ({})) : notFound()
        ),
        http.put(path('/Customer/TransferRequests/Deny/:id'), ({ params }) =>
            params.id === INCOMING_REQUEST_ID ? guarded(() => ({})) : notFound()
        ),
        http.post(path('/Customer/Transfers/TransferRequest'), () =>
            guarded(
                (): CustomerCreateFiatTransferWithTransferRequestViewModel => ({
                    amount: incoming.amount,
                    canAddAsFriend: true,
                    currency: TRY_CURRENCY,
                    description: incoming.description ?? null,
                    expireDate: EXPIRES,
                    fee: 2.5,
                    imageUrl: {},
                    name: incoming.name,
                    point: 0,
                    surname: incoming.surname,
                    token: 'approve-token',
                    total: incoming.amount + 2.5,
                })
            )
        ),
    ]
}
