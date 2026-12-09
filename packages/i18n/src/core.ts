import { createTranslator } from 'use-intl'

import type { tr } from './messages/tr'

export const locales = ['tr', 'en'] as const
export type Locale = (typeof locales)[number]
export const defaultLocale: Locale = 'tr'

export type Messages = typeof tr

export type Translation = Strings<Messages>

type Strings<T> = T extends string
    ? string
    : { readonly [K in keyof T]?: Strings<T[K]> }

declare module 'use-intl' {
    interface AppConfig {
        Locale: Locale
        Messages: Messages
    }
}

export type Translator = ReturnType<typeof createTranslator<Messages>>

const STORAGE_KEY = 'bishy-locale'

export function storedLocale(): Locale {
    if (typeof localStorage === 'undefined') return defaultLocale
    const value = localStorage.getItem(STORAGE_KEY)
    return isLocale(value) ? value : defaultLocale
}

export function storeLocale(locale: Locale): void {
    localStorage.setItem(STORAGE_KEY, locale)
}

export function translator(locale: Locale, messages: Messages): Translator {
    return createTranslator({ locale, messages })
}

function isLocale(value: unknown): value is Locale {
    return locales.includes(value as Locale)
}
