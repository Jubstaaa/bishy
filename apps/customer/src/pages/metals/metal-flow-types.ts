import type { BasicCurrencyViewModel } from '@bishy/api'

export interface MetalCreated {
    currency: BasicCurrencyViewModel
    expireDate: string
    fixedPrice: number
    preciousMetalCurrency: BasicCurrencyViewModel
    token: string
}

export interface MetalOperations {
    cancel: (token: string) => Promise<unknown>
    complete: (token: string) => Promise<unknown>
    create: (accountIds: {
        fiatAccountId: string
        metalAccountId: string
    }) => Promise<MetalCreated>
    update: (
        token: string,
        body: { amount: number; isFiatAmount: boolean }
    ) => Promise<MetalQuote>
}

export interface MetalQuote extends MetalCreated {
    amount: number
    fee: number
    point: number
    preciousMetalAmount: number
    total: number
}

export type MetalSide = 'buy' | 'sell'
