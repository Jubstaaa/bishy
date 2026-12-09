import { getTranslator } from '@bishy/i18n/catalog'
import { zodResolver } from '@hookform/resolvers/zod'

import { z } from '@/features/forms/zod'
import { documentLocale } from '@/i18n/locale-path'

const t = getTranslator(documentLocale())
const REQUIRED = { error: t('vpos.form.required') }
export const INVALID = { error: t('vpos.form.invalid') }

const PHONE = /^\+?\d[\d\s()-]{6,18}\d$/

export const text = (min: number, max: number): z.ZodString =>
    z.string().trim().min(1, REQUIRED).min(min).max(max)

export const phone = z.string().trim().min(1, REQUIRED).regex(PHONE, INVALID)

const contactFields = {
    email: z.string().trim().min(1, REQUIRED).pipe(z.email(INVALID).max(254)),
    fullName: text(2, 100),
    message: text(10, 2000),
    phone,
    subject: text(2, 150),
}

export const contactFormSchema = z.object(contactFields)

export type ContactFormValues = z.infer<typeof contactFormSchema>

export const contactResolver = zodResolver(contactFormSchema)
