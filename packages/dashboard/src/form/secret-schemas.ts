import { z } from 'zod'

import { t } from '../copy'

export const secretSchemas = {
    password: z.string().min(1, t('dashboard.password.required')),
    pin: z.string().regex(/^\d{6}$/, t('dashboard.pin.format')),
} as const

export const keptPasswordSchema = z
    .string()
    .optional()
    .transform(value => value || undefined)
