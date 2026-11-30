import { z } from 'zod'

import { vposFormSchema } from '@/features/vpos/vposFields'

z.config(z.locales.tr())

export type StepErrors = Partial<Record<keyof VposValues, string>>

export interface StepMessages {
    invalid: string
    required: string
}

export interface VposValues {
    address: string
    averageSales: string
    balanceTransferDay: string
    companyIndustry: string
    companyName: string
    dailySalesVolume: string
    email: string
    fullName: string
    isUsingVpos: '' | 'no' | 'yes'
    minMaxProductPrice: string
    monthlySalesVolume: string
    phone: string
    providerCompany: string
    taxNumber: string
    vposRate: string
    website: string
}

export const EMPTY_VPOS: VposValues = {
    address: '',
    averageSales: '',
    balanceTransferDay: '',
    companyIndustry: '',
    companyName: '',
    dailySalesVolume: '',
    email: '',
    fullName: '',
    isUsingVpos: '',
    minMaxProductPrice: '',
    monthlySalesVolume: '',
    phone: '',
    providerCompany: '',
    taxNumber: '',
    vposRate: '',
    website: '',
}

export const STEP_FIELDS: readonly (readonly (keyof VposValues)[])[] = [
    [
        'companyName',
        'taxNumber',
        'fullName',
        'phone',
        'email',
        'website',
        'address',
    ],
    [
        'companyIndustry',
        'dailySalesVolume',
        'monthlySalesVolume',
        'averageSales',
        'minMaxProductPrice',
        'isUsingVpos',
        'providerCompany',
    ],
    ['balanceTransferDay', 'vposRate'],
]

const SCHEMES = /^[a-z][a-z\d+.-]*:\/\//i

const STEP_SCHEMAS: readonly z.ZodType[] = [
    vposFormSchema.pick({
        address: true,
        companyName: true,
        email: true,
        fullName: true,
        phone: true,
        taxNumber: true,
        website: true,
    }),
    vposFormSchema
        .pick({
            averageSales: true,
            companyIndustry: true,
            dailySalesVolume: true,
            isUsingVpos: true,
            minMaxProductPrice: true,
            monthlySalesVolume: true,
            providerCompany: true,
        })
        .refine(value => !value.isUsingVpos || Boolean(value.providerCompany), {
            path: ['providerCompany'],
        }),
    vposFormSchema.pick({ balanceTransferDay: true, vposRate: true }),
]

export function toPayload(values: VposValues): Record<string, unknown> {
    const using = values.isUsingVpos === 'yes'
    const website = values.website.trim()
    return {
        address: values.address,
        averageSales: values.averageSales,
        balanceTransferDay: numeric(values.balanceTransferDay),
        companyIndustry: values.companyIndustry,
        companyName: values.companyName,
        dailySalesVolume: values.dailySalesVolume,
        email: values.email,
        fullName: values.fullName,
        isUsingVpos: values.isUsingVpos === '' ? undefined : using,
        minMaxProductPrice: values.minMaxProductPrice,
        monthlySalesVolume: values.monthlySalesVolume,
        phone: values.phone,
        providerCompany: using ? values.providerCompany : undefined,
        taxNumber: values.taxNumber,
        vposRate: numeric(values.vposRate.replace(',', '.')),
        website:
            website === '' || SCHEMES.test(website)
                ? website
                : `https://${website}`,
    }
}

export function validateStep(
    step: number,
    values: VposValues,
    messages: StepMessages
): StepErrors {
    const schema = STEP_SCHEMAS[step]
    if (schema === undefined) {
        return {}
    }
    const parsed = schema.safeParse(toPayload(values))
    if (parsed.success) {
        return {}
    }
    const errors: StepErrors = {}
    for (const issue of parsed.error.issues) {
        const field = issue.path[0] as keyof VposValues
        errors[field] ??=
            values[field] === ''
                ? messages.required
                : issue.code === 'invalid_type'
                  ? messages.invalid
                  : issue.message
    }
    return errors
}

function numeric(value: string): number | undefined {
    const trimmed = value.trim()
    return trimmed === '' ? undefined : Number(trimmed)
}
