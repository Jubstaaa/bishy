import type {
    CustomerCreatePreciousMetalBuyViewModel,
    CustomerGetAccountsForCustomerViewModel,
    CustomerUpdatePreciousMetalBuyAmountViewModel,
} from '@bishy/api'

import { http, type HttpHandler } from 'msw'

import { customerAccounts } from './customer-fixtures'
import { TRY_CURRENCY } from './fixtures'
import { badRequest, type Guarded, type Path } from './helpers'

const METAL_ACCOUNT_ID = 'a1000000-0000-4000-8000-000000000004'
const GOLD_CURRENCY = {
    ...TRY_CURRENCY,
    code: 'XAU',
    id: '6c0b7f3e-0000-4000-8000-000000000004',
    pattern: '#,##0.000',
    symbol: 'gr',
    title: 'Altın',
    type: 2,
} as const
const GOLD_PRICE = 3000
const METAL_FEE = 5
const METAL_LIMIT = 24000
const EXPIRES = '2030-01-01T00:00:00Z'

export const accountsWithGold: CustomerGetAccountsForCustomerViewModel[] =
    customerAccounts.flatMap(account =>
        account.isDefault
            ? [
                  account,
                  {
                      ...account,
                      balance: 2.5,
                      currency: GOLD_CURRENCY,
                      id: METAL_ACCOUNT_ID,
                      isDefault: false,
                      title: 'Altın',
                  },
              ]
            : [account]
    )

export function metalHandlers(path: Path, guarded: Guarded): HttpHandler[] {
    const flows = ['Buy', 'Sell'].flatMap(side => [
        http.post(path(`/Customer/Transfers/PreciousMetal/${side}`), () =>
            guarded((): CustomerCreatePreciousMetalBuyViewModel => ({
                currency: TRY_CURRENCY,
                expireDate: EXPIRES,
                fixedPrice: GOLD_PRICE,
                preciousMetalCurrency: GOLD_CURRENCY,
                token: 'metal-token',
            }))
        ),
        http.put(
            path(`/Customer/Transfers/PreciousMetal/${side}/Amount`),
            async ({ request }) => {
                const { amount, isFiatAmount } = (await request.json()) as {
                    amount: number
                    isFiatAmount: boolean
                }
                const fiat = isFiatAmount ? amount : amount * GOLD_PRICE
                if (fiat > METAL_LIMIT) return badRequest('Yetersiz bakiye.')
                return guarded(
                    (): CustomerUpdatePreciousMetalBuyAmountViewModel => ({
                        amount: fiat,
                        currency: TRY_CURRENCY,
                        expireDate: EXPIRES,
                        fee: METAL_FEE,
                        fixedPrice: GOLD_PRICE,
                        point: 0,
                        preciousMetalAmount: fiat / GOLD_PRICE,
                        preciousMetalCurrency: GOLD_CURRENCY,
                        token: 'metal-token',
                        total: fiat + METAL_FEE,
                    })
                )
            }
        ),
        http.put(
            path(`/Customer/Transfers/PreciousMetal/${side}/Complete`),
            () => guarded(() => ({}))
        ),
        http.put(path(`/Customer/Transfers/PreciousMetal/${side}/Cancel`), () =>
            guarded(() => ({}))
        ),
    ])
    return [
        ...flows,
        http.post(path('/Customer/Accounts/:currencyId'), () =>
            guarded(() => customerAccounts[2] ?? {})
        ),
        http.post(path('/Common/Notifications/Request'), () =>
            guarded(() => ({}))
        ),
    ]
}
