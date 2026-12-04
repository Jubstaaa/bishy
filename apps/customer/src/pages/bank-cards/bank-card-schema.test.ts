import { describe, expect, it } from 'vitest'

import {
    bankCardCreateSchema,
    bankCardRenameSchema,
} from '@/pages/bank-cards/bank-card-schema'

const valid = {
    cvv: '123',
    expiry: '12/99',
    name: 'Maaş kartım',
    number: '4543 6000 0000 5678',
}

describe('bank card schemas', () => {
    it('passes a valid card and keeps the digits only', () => {
        const parsed = bankCardCreateSchema.parse({
            ...valid,
            number: '4111 1111 1111 1111',
        })
        expect(parsed.number).toBe('4111111111111111')
    })

    it('rejects a number that fails the Luhn check', () => {
        expect(
            bankCardCreateSchema.safeParse({
                ...valid,
                number: '4111 1111 1111 1112',
            }).success
        ).toBe(false)
    })

    it('rejects a short name, an expired card and a bad security code', () => {
        expect(
            bankCardCreateSchema.safeParse({ ...valid, name: 'a' }).success
        ).toBe(false)
        expect(
            bankCardCreateSchema.safeParse({ ...valid, expiry: '01/20' })
                .success
        ).toBe(false)
        expect(
            bankCardCreateSchema.safeParse({ ...valid, cvv: '12' }).success
        ).toBe(false)
    })

    it('renames with the name alone', () => {
        expect(bankCardRenameSchema.parse({ name: ' Yeni ad ' })).toEqual({
            name: 'Yeni ad',
        })
    })
})
