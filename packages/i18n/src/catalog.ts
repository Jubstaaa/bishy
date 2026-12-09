import { deepmerge } from 'deepmerge-ts'

import {
    defaultLocale,
    type Locale,
    type Messages,
    type Translation,
    translator,
    type Translator,
} from './core'
import { en } from './messages/en'
import { tr } from './messages/tr'

function withEnglish(english: typeof en): Messages {
    return deepmerge(
        tr,
        english satisfies Translation
    ) as Translation as Messages
}

const catalogs: Record<Locale, Messages> = { en: withEnglish(en), tr }

export function getMessages(locale: Locale = defaultLocale): Messages {
    return catalogs[locale]
}

export function getTranslator(locale: Locale = defaultLocale): Translator {
    return translator(locale, getMessages(locale))
}
