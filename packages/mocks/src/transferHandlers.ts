import type {
    CustomerCreateFiatTransferViewModel,
    CustomerGetFriendsViewModel,
    CustomerUpdateFiatTransferAmountViewModel,
} from '@bishy/api'

import { http, type HttpHandler } from 'msw'

import { TRY_CURRENCY } from './fixtures'
import { badRequest, type Guarded, type Path } from './helpers'

export const TRANSFER_PHONE = '+905551112233'
export const TRANSFER_IBAN = 'TR330006100519786457841326'
const TRANSFER_FEE_RATE = 0.01
const TRANSFER_LIMIT = 24000
const FRIEND_ID = 'f2000000-0000-4000-8000-000000000001'

const friends: CustomerGetFriendsViewModel[] = [
    { id: FRIEND_ID, imageUrl: {}, name: 'Mehmet', surname: 'Kaya' },
]

const RECIPIENT_NAME = { name: 'Ayşe', surname: 'Demir' }
const EXPIRES = '2030-01-01T00:00:00Z'

export function transferHandlers(path: Path, guarded: Guarded): HttpHandler[] {
    return [
        http.get(path('/Customer/Friends'), ({ request }) =>
            guarded(() => ({
                hasNextPage: false,
                itemCount: friends.length,
                items: friends,
                maxPageCount: 1,
                pageIndex: Number(
                    new URL(request.url).searchParams.get('pageIndex') ?? 1
                ),
            }))
        ),
        http.post(path('/Customer/Transfers'), ({ request }) => {
            const recipient = recipientOf(new URL(request.url).searchParams)
            if (!recipient) return badRequest('Alıcı bulunamadı.')
            return guarded((): CustomerCreateFiatTransferViewModel => ({
                ...recipient,
                currency: TRY_CURRENCY,
                expireDate: EXPIRES,
                imageUrl: {},
                token: `transfer-${recipient.name}-${recipient.surname}`,
            }))
        }),
        http.put(path('/Customer/Transfers/Amount'), async ({ request }) => {
            const { amount, description } = (await request.json()) as {
                amount: number
                description?: string
            }
            if (amount > TRANSFER_LIMIT) return badRequest('Yetersiz bakiye.')
            const fee = Math.round(amount * TRANSFER_FEE_RATE * 100) / 100
            return guarded((): CustomerUpdateFiatTransferAmountViewModel => ({
                ...RECIPIENT_NAME,
                amount,
                canAddAsFriend: true,
                currency: TRY_CURRENCY,
                description: description ?? null,
                expireDate: EXPIRES,
                fee,
                imageUrl: {},
                point: 0,
                token: new URL(request.url).searchParams.get('token') ?? '',
                total: amount + fee,
            }))
        }),
        http.put(path('/Customer/Transfers/Complete'), () =>
            guarded(() => ({}))
        ),
        http.put(path('/Customer/Transfers/Cancel'), () => guarded(() => ({}))),
    ]
}

function recipientOf(query: URLSearchParams) {
    const found =
        query.get('PhoneNumber') === TRANSFER_PHONE ||
        query.get('Email') === 'ayse@example.com' ||
        query.get('Iban') === TRANSFER_IBAN ||
        query.get('AccountCode') === 'BSH-0000-1111'
    if (found) return RECIPIENT_NAME
    const friend = friends.find(item => item.id === query.get('FriendId'))
    return friend && { name: friend.name, surname: friend.surname }
}
