export const TYPE_KEYS = [
    'none',
    'cancel',
    'withdraw',
    'payment',
    'deposit',
    'cashback',
    'transfer',
    'refund',
    'reward',
    'fee',
    'buy',
    'sell',
] as const

type TypeKey = (typeof TYPE_KEYS)[number]

const EXCLUDED_BY_CURRENCY: Record<number, readonly TypeKey[]> = {
    0: ['buy', 'sell'],
    1: ['withdraw', 'deposit', 'cashback', 'transfer', 'fee', 'buy', 'sell'],
    2: ['transfer', 'cashback', 'payment'],
}

export function typeOptionsFor(currencyType: number) {
    const excluded = EXCLUDED_BY_CURRENCY[currencyType] ?? []
    return TYPE_KEYS.flatMap((key, value) =>
        excluded.includes(key) ? [] : [{ key, value }]
    )
}
