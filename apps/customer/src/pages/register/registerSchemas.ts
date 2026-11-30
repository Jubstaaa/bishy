import {
    agreementsSchema,
    phoneSchema,
    pinSchema,
    tcknSchema,
} from '@bishy/dashboard/kit'
import { z } from 'zod'

import { t } from '@/copy'

export const AGREEMENT_IDS = [
    'disclosure',
    'consent',
    'wallet',
    'commercial',
] as const

const MIN_AGE = 18

const name = z
    .string()
    .trim()
    .min(2, t('customer.register.profile.nameLength'))
    .max(50, t('customer.register.profile.nameLength'))
const required = z.string().min(1, t('customer.register.identity.required'))

function isAdult(date: string): boolean {
    const limit = new Date()
    limit.setFullYear(limit.getFullYear() - MIN_AGE)
    return new Date(date) <= limit
}

export const phoneStepSchema = z.object({
    agreements: agreementsSchema(AGREEMENT_IDS),
    phone: phoneSchema,
})

export const profileSchema = z
    .object({
        email: z.email(t('customer.register.profile.emailFormat')),
        name,
        password: pinSchema,
        passwordVerify: z.string(),
        referenceCode: z.string().trim(),
        surname: name,
    })
    .refine(values => values.password === values.passwordVerify, {
        error: t('dashboard.pin.mismatch'),
        path: ['passwordVerify'],
    })

export const identitySchema = z.object({
    address: z
        .string()
        .trim()
        .min(10, t('customer.register.identity.addressLength')),
    birthday: z
        .string()
        .refine(isAdult, t('customer.register.identity.underage')),
    cityId: required,
    countryId: required,
    districtId: required,
    gender: z.number(t('customer.register.identity.required')),
    identityNumber: tcknSchema,
    neighbourhoodId: required,
    serialNumber: z
        .string()
        .regex(
            /^[A-Z]\d{2}[A-Z]\d{5}$/i,
            t('customer.register.identity.serialNumber')
        ),
})

export type IdentityValues = z.infer<typeof identitySchema>
export type PhoneStepValues = z.infer<typeof phoneStepSchema>
export type ProfileValues = z.infer<typeof profileSchema>
