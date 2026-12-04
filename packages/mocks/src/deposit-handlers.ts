import type {
    CustomerCreateFiatDepositViewModel,
    CustomerGetAccountDetailsForCustomerViewModel,
    CustomerUpdateFiatDepositAmountViewModel,
} from '@bishy/api'

import { http, type HttpHandler } from 'msw'

import { TRY_CURRENCY } from './fixtures'
import { badRequest, type Guarded, type Path } from './helpers'

export const THREE_D_SECURE_URL = 'https://bank.example.com/3ds/abc'
const CARD_NAME = 'Maaş kartım'
const DEPOSIT_FEE = 3
const DEPOSIT_LIMIT = 24000
const EXPIRES = '2030-01-01T00:00:00Z'

const details: CustomerGetAccountDetailsForCustomerViewModel[] = [
    { description: '', title: 'Hesap sahibi', value: 'Elif Yılmaz' },
    { description: 'Aylık', title: 'Hesap işletim ücreti', value: '₺0,00' },
]

export function depositHandlers(path: Path, guarded: Guarded): HttpHandler[] {
    return [
        http.get(path('/Customer/Accounts/Details'), () =>
            guarded(() => details)
        ),
        http.post(path('/Customer/Transfers/Deposit'), () =>
            guarded((): CustomerCreateFiatDepositViewModel => ({
                currency: TRY_CURRENCY,
                darkImageUrl: {},
                expireDate: EXPIRES,
                lightImageUrl: {},
                name: CARD_NAME,
                token: 'deposit-token',
            }))
        ),
        http.put(
            path('/Customer/Transfers/Deposit/Amount'),
            async ({ request }) => {
                const { amount } = (await request.json()) as { amount: number }
                if (amount > DEPOSIT_LIMIT) return badRequest('Limit aşıldı.')
                return guarded(
                    (): CustomerUpdateFiatDepositAmountViewModel => ({
                        amount,
                        currency: TRY_CURRENCY,
                        darkImageUrl: {},
                        expireDate: EXPIRES,
                        fee: DEPOSIT_FEE,
                        lightImageUrl: {},
                        name: CARD_NAME,
                        point: 0,
                        token: 'deposit-token',
                        total: amount + DEPOSIT_FEE,
                    })
                )
            }
        ),
        http.put(path('/Customer/Transfers/Deposit/Complete'), () =>
            guarded(() => THREE_D_SECURE_URL)
        ),
        http.put(path('/Customer/Transfers/Deposit/Cancel'), () =>
            guarded(() => ({}))
        ),
    ]
}
