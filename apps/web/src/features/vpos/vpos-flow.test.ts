import { zCommonCreateVposApplyModel } from '@bishy/api/schemas'
import { describe, expect, it } from 'vitest'

import { vposFormSchema } from './vpos-fields'
import {
    EMPTY_VPOS,
    STEP_FIELDS,
    toPayload,
    validateStep,
    type VposValues,
} from './vpos-flow'

const messages = { invalid: 'geçersiz', required: 'zorunlu' }

const filled: VposValues = {
    address: 'Atatürk Cad. No 1, İstanbul',
    averageSales: '500',
    balanceTransferDay: '2',
    companyIndustry: 'E-ticaret',
    companyName: 'Örnek A.Ş.',
    dailySalesVolume: '10000',
    email: 'ayse@example.com',
    fullName: 'Ayşe Yılmaz',
    isUsingVpos: 'no',
    minMaxProductPrice: '10-500',
    monthlySalesVolume: '300000',
    phone: '+90 555 123 45 67',
    providerCompany: '',
    taxNumber: '1234567890',
    vposRate: '2,5',
    website: 'www.example.com',
}

describe('toPayload', () => {
    it('adds a scheme to a bare website and reads a decimal comma', () => {
        expect(toPayload(filled)).toMatchObject({
            vposRate: 2.5,
            website: 'https://www.example.com',
        })
        expect(
            toPayload({ ...filled, website: 'http://example.com' })
        ).toMatchObject({ website: 'http://example.com' })
    })

    it('maps the yes and no choice and drops the provider unless one is used', () => {
        expect(toPayload({ ...filled, providerCompany: 'X' })).toMatchObject({
            isUsingVpos: false,
            providerCompany: undefined,
        })
        expect(
            toPayload({ ...filled, isUsingVpos: 'yes', providerCompany: 'X' })
        ).toMatchObject({ isUsingVpos: true, providerCompany: 'X' })
        expect(toPayload(EMPTY_VPOS)).toMatchObject({
            balanceTransferDay: undefined,
            isUsingVpos: undefined,
        })
    })

    it('produces a payload the backend model and the form schema accept', () => {
        expect(
            zCommonCreateVposApplyModel.safeParse(toPayload(filled)).success
        ).toBe(true)
        expect(vposFormSchema.safeParse(toPayload(filled)).success).toBe(true)
    })
})

describe('validateStep', () => {
    it('accepts every step of a complete form', () => {
        for (const step of [0, 1, 2]) {
            expect(validateStep(step, filled, messages)).toEqual({})
        }
    })

    it('reports empty fields as required', () => {
        const errors = validateStep(0, EMPTY_VPOS, messages)
        expect(Object.keys(errors).sort()).toEqual(
            [...(STEP_FIELDS[0] ?? [])].sort()
        )
        expect(
            Object.values(errors).every(message => message === 'zorunlu')
        ).toBe(true)
    })

    it('reports a malformed value with the Turkish zod message', () => {
        const errors = validateStep(
            0,
            { ...filled, email: 'yok', taxNumber: '12' },
            messages
        )
        expect(Object.keys(errors).sort()).toEqual(['email', 'taxNumber'])
        expect(errors.email).not.toBe('zorunlu')
        expect(errors.email).toMatch(/[ğüşıöçİ]/i)
    })

    it('rejects a transfer day outside 1 to 30 and text in a number field', () => {
        expect(
            validateStep(2, { ...filled, balanceTransferDay: '45' }, messages)
        ).toHaveProperty('balanceTransferDay')
        expect(
            validateStep(2, { ...filled, vposRate: 'abc' }, messages)
        ).toEqual({ vposRate: 'geçersiz' })
    })

    it('needs a provider only when the applicant already uses a VPOS', () => {
        expect(
            validateStep(
                1,
                { ...filled, isUsingVpos: 'yes', providerCompany: '' },
                messages
            )
        ).toEqual({ providerCompany: 'zorunlu' })
        expect(
            validateStep(
                1,
                { ...filled, isUsingVpos: 'yes', providerCompany: 'Banka' },
                messages
            )
        ).toEqual({})
    })

    it('has no step past the last one', () => {
        expect(validateStep(3, EMPTY_VPOS, messages)).toEqual({})
    })
})

describe('steps', () => {
    it('cover every field of the shared schema exactly once', () => {
        expect(STEP_FIELDS.flat().sort()).toEqual(
            Object.keys(vposFormSchema.shape).sort()
        )
    })
})
