import type {
    CustomerCreateFiatWithdrawViewModel,
    CustomerGetContractedBankAccountsForCustomerViewModel,
    CustomerUpdateFiatWithdrawAmountViewModel,
} from '@bishy/api'

import { http, type HttpHandler } from 'msw'

import { TRY_CURRENCY } from './fixtures'
import { badRequest, type Guarded, type Path } from './helpers'

const WITHDRAW_FEE = 5
const WITHDRAW_LIMIT = 24000
const EXPIRES = '2030-01-01T00:00:00Z'

const contracted: CustomerGetContractedBankAccountsForCustomerViewModel[] = [
    {
        accountHolder: 'Bishy Ödeme ve Elektronik Para Hizmetleri A.Ş.',
        bankName: 'Akbank',
        createDate: '2025-01-01T00:00:00Z',
        darkImageUrl: {},
        description: 'BSH-4821-7730 hesap kodunu yaz',
        iban: 'TR120006200000012345678901',
        lightImageUrl: {},
        status: 0,
    },
]

export function bankHandlers(path: Path, guarded: Guarded): HttpHandler[] {
    return [
        http.get(path('/Customer/ContractedBankAccounts'), () =>
            guarded(() => contracted)
        ),
        http.post(path('/Customer/Transfers/Withdraw'), () =>
            guarded((): CustomerCreateFiatWithdrawViewModel => ({
                currency: TRY_CURRENCY,
                darkImageUrl: {},
                expireDate: EXPIRES,
                lightImageUrl: {},
                name: 'Garanti BBVA',
                token: 'withdraw-token',
            }))
        ),
        http.put(
            path('/Customer/Transfers/Withdraw/Amount'),
            async ({ request }) => {
                const { amount } = (await request.json()) as { amount: number }
                if (amount > WITHDRAW_LIMIT)
                    return badRequest('Yetersiz bakiye.')
                return guarded(
                    (): CustomerUpdateFiatWithdrawAmountViewModel => ({
                        amount,
                        currency: TRY_CURRENCY,
                        darkImageUrl: {},
                        expireDate: EXPIRES,
                        fee: WITHDRAW_FEE,
                        lightImageUrl: {},
                        name: 'Garanti BBVA',
                        token: 'withdraw-token',
                        total: amount + WITHDRAW_FEE,
                    })
                )
            }
        ),
        http.put(path('/Customer/Transfers/Withdraw/Complete'), () =>
            guarded(() => ({}))
        ),
        http.put(path('/Customer/Transfers/Withdraw/Cancel'), () =>
            guarded(() => ({}))
        ),
    ]
}
