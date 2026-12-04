import type { DescriptionItem } from './DescriptionList'

import { t } from '../copy'

interface Localization {
    languageCode: string
}

const LANGUAGE_NAMES: Record<string, string> = {
    en: t('dashboard.localization.en'),
    tr: t('dashboard.localization.tr'),
}

export function languageName(code: string): string {
    return LANGUAGE_NAMES[code] ?? code
}

export function localizedItems<T extends Localization>(
    localizations: T[],
    fields: { label: string; name: Exclude<keyof T, 'languageCode'> }[]
): DescriptionItem[] {
    return localizations.flatMap(localization =>
        fields.map(({ label, name }) => ({
            label: `${languageName(localization.languageCode)}: ${label}`,
            value: String(localization[name]),
        }))
    )
}
