import { describe, expect, it } from 'vitest'

import { bankAccountSchema } from '@/pages/bank-accounts/bank-account-schema'

describe('bankAccountSchema', () => {
    it('normalises a grouped IBAN and trims the name', () => {
        expect(
            bankAccountSchema.parse({
                iban: 'tr33 0006 1005 1978 6457 8413 26',
                name: '  Maaş  ',
            })
        ).toEqual({ iban: 'TR330006100519786457841326', name: 'Maaş' })
    })

    it('rejects a short name and a foreign or broken IBAN', () => {
        expect(
            bankAccountSchema.safeParse({
                iban: 'TR330006100519786457841326',
                name: 'M',
            }).success
        ).toBe(false)
        expect(
            bankAccountSchema.safeParse({
                iban: 'DE89370400440532013000',
                name: 'Maaş',
            }).success
        ).toBe(false)
        expect(
            bankAccountSchema.safeParse({
                iban: 'TR330006100519786457841327',
                name: 'Maaş',
            }).success
        ).toBe(false)
    })
})
