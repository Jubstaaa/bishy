import { describe, expect, it } from 'vitest'

import { typeOptionsFor } from '@/pages/transactions/transaction-types'

const keysFor = (currencyType: number) =>
    typeOptionsFor(currencyType).map(({ key }) => key)

describe('typeOptionsFor', () => {
    it('offers only the point types for a point account', () => {
        expect(keysFor(1)).toEqual([
            'none',
            'cancel',
            'payment',
            'refund',
            'reward',
        ])
    })

    it('leaves out transfer, cashback and payment for precious metals', () => {
        expect(keysFor(2)).not.toContain('transfer')
        expect(keysFor(2)).not.toContain('cashback')
        expect(keysFor(2)).not.toContain('payment')
        expect(keysFor(2)).toContain('buy')
    })

    it('leaves out buy and sell for fiat and splits transfers by direction', () => {
        expect(keysFor(0)).not.toContain('buy')
        expect(keysFor(0)).not.toContain('transfer')
        expect(keysFor(0)).toContain('deposit')
        expect(keysFor(0)).toContain('incomingTransfer')
        expect(keysFor(0)).toContain('outgoingTransfer')
    })

    it('keeps the type value the server expects', () => {
        expect(typeOptionsFor(1).map(({ value }) => value)).toEqual([
            0, 1, 3, 7, 8,
        ])
    })
})
