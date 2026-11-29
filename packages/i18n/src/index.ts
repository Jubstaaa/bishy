import { createTranslator } from 'use-intl'

import { tr } from './messages/tr'

export const locales = ['tr'] as const
export type Locale = (typeof locales)[number]
export const defaultLocale: Locale = 'tr'

const catalogs = { tr } as const satisfies Record<Locale, typeof tr>
export type Messages = typeof tr

declare module 'use-intl' {
    interface AppConfig {
        Locale: Locale
        Messages: Messages
    }
}

export type Translator = ReturnType<typeof createTranslator<Messages>>

export function getMessages(locale: Locale = defaultLocale): Messages {
    return catalogs[locale]
}

export function getTranslator(locale: Locale = defaultLocale): Translator {
    return createTranslator({ locale, messages: getMessages(locale) })
}
