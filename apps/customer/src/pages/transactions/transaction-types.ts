import { CurrencyType, TransactionType } from '@bishy/api'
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
    [CurrencyType.FIAT]: ['buy', 'sell', 'transfer'],
    [CurrencyType.POINT]: [
        'withdraw',
        'deposit',
        'cashback',
        'transfer',
        'fee',
        'buy',
        'sell',
    ],
    [CurrencyType.PRECIOUS_METAL]: ['transfer', 'cashback', 'payment'],
}

const TRANSFER_TYPE = TransactionType.TRANSFER

export const TRANSFER_DIRECTIONS = {
    incomingTransfer: { sign: '+', type: TRANSFER_TYPE },
    outgoingTransfer: { sign: '-', type: TRANSFER_TYPE },
} as const

export type TransferDirectionKey = keyof typeof TRANSFER_DIRECTIONS

export function isTransferDirection(
    value: unknown
): value is TransferDirectionKey {
    return typeof value === 'string' && value in TRANSFER_DIRECTIONS
}

export function typeOptionsFor(
    currencyType: number
): { key: TransferDirectionKey | TypeKey; value: number | string }[] {
    const excluded = EXCLUDED_BY_CURRENCY[currencyType] ?? []
    const options = TYPE_KEYS.flatMap((key, value) =>
        excluded.includes(key) ? [] : [{ key, value }]
    )
    return currencyType === CurrencyType.FIAT
        ? [
              ...options,
              { key: 'incomingTransfer', value: 'incomingTransfer' },
              { key: 'outgoingTransfer', value: 'outgoingTransfer' },
          ]
        : options
}
