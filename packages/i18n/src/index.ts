import { deepmerge } from 'deepmerge-ts'

import { type Locale, type Messages, translator, type Translator } from './core'
import { auth } from './messages/tr/auth'
import { common } from './messages/tr/common'
import { dashboard } from './messages/tr/dashboard'
import { errors } from './messages/tr/errors'

export {
    defaultLocale,
    type Locale,
    locales,
    type Messages,
    storedLocale,
    storeLocale,
    type Translator,
} from './core'

export type Scope = 'backoffice' | 'customer' | 'merchant' | 'shared'

type Catalog = Partial<Messages>

const sharedTurkish = { auth, common, dashboard, errors } as const

const turkish: Record<Scope, () => Promise<Catalog>> = {
    backoffice: async () => ({
        backoffice: (await import('./messages/tr/backoffice')).backoffice,
    }),
    customer: async () => ({
        customer: (await import('./messages/tr/customer')).customer,
    }),
    merchant: async () => ({
        merchant: (await import('./messages/tr/merchant')).merchant,
    }),
    shared: () => Promise.resolve({}),
}

const english: Record<Scope, () => Promise<object>> = {
    backoffice: async () => ({
        backoffice: (await import('./messages/en/backoffice')).backoffice,
    }),
    customer: async () => ({
        customer: (await import('./messages/en/customer')).customer,
    }),
    merchant: async () => ({
        merchant: (await import('./messages/en/merchant')).merchant,
    }),
    shared: () => Promise.resolve({}),
}

export async function loadTranslator(
    locale: Locale,
    scope: Scope
): Promise<Translator> {
    return translator(locale, await loadMessages(locale, scope))
}

async function loadMessages(locale: Locale, scope: Scope): Promise<Messages> {
    const base = { ...sharedTurkish, ...(await turkish[scope]()) }
    if (locale === 'tr') return base as Messages
    const [{ shared }, own] = await Promise.all([
        import('./messages/en/shared'),
        english[scope](),
    ])
    return deepmerge(base, shared, own) as Messages
}
