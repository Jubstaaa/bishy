import { zodResolver } from '@hookform/resolvers/zod'

import { z } from '@/features/forms/zod'

export const PHONE = /^\+?\d[\d\s()-]{6,18}\d$/

export const text = (min: number, max: number): z.ZodString =>
    z.string().trim().min(min).max(max)

const contactFields = {
    email: z.email().max(254),
    fullName: text(2, 100),
    message: text(10, 2000),
    phone: z.string().trim().regex(PHONE),
    subject: text(2, 150),
}

export const contactFormSchema = z.object(contactFields)

export type ContactFormValues = z.infer<typeof contactFormSchema>

export const contactResolver = zodResolver(contactFormSchema)
