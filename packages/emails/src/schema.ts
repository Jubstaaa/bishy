import { z } from 'zod'

export const langSchema = z.enum(['en', 'tr'])

export type Lang = z.infer<typeof langSchema>

export const baseSchema = z.object({ lang: langSchema })

export type Copy<T> = Record<Lang, T>
