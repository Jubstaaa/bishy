import { describe, expect, it } from 'vitest'

import {
    amountSchema,
    cardNumberSchema,
    ibanSchema,
    maskCardNumber,
    parseAmount,
    phoneSchema,
    tcknSchema,
} from './kit-schemas'

const ok = (
    schema: { safeParse: (value: string) => { success: boolean } },
    value: string
) => schema.safeParse(value).success

describe('kit schemas', () => {
    it('accepts a Turkish mobile number and normalises it', () => {
        expect(phoneSchema.parse('0555 123 45 67')).toBe('+905551234567')
        expect(ok(phoneSchema, '12345')).toBe(false)
        expect(ok(phoneSchema, '+14155552671')).toBe(false)
    })

    it('checks the IBAN checksum and the TR prefix', () => {
        expect(ibanSchema.parse('tr33 0006 1005 1978 6457 8413 26')).toBe(
            'TR330006100519786457841326'
        )
        expect(ok(ibanSchema, 'TR330006100519786457841327')).toBe(false)
        expect(ok(ibanSchema, 'DE89370400440532013000')).toBe(false)
    })

    it('checks the card number length and Luhn', () => {
        expect(cardNumberSchema.parse('4111 1111 1111 1111')).toBe(
            '4111111111111111'
        )
        expect(ok(cardNumberSchema, '4111 1111 1111 1112')).toBe(false)
        expect(ok(cardNumberSchema, '411111111111')).toBe(false)
        expect(maskCardNumber('4111 1111 1111 1234')).toBe('•••• 1234')
    })

    it('checks the TCKN checksum', () => {
        expect(ok(tcknSchema, '10000000146')).toBe(true)
        expect(ok(tcknSchema, '10000000147')).toBe(false)
        expect(ok(tcknSchema, '01234567890')).toBe(false)
        expect(ok(tcknSchema, '1234')).toBe(false)
    })

    it('limits the amount by decimals, sign, the global and the balance maximum', () => {
        const schema = amountSchema({ max: 500 })
        expect(parseAmount('12,5')).toBe(12.5)
        expect(ok(schema, '12,50')).toBe(true)
        expect(ok(schema, '12,505')).toBe(false)
        expect(ok(schema, '0')).toBe(false)
        expect(ok(schema, '500,01')).toBe(false)
        expect(ok(amountSchema(), '10000000')).toBe(false)
    })
})
