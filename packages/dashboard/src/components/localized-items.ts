import type { DescriptionItem } from './description-list'

import { t } from '../copy'

interface Localization {
    languageCode: string
}

const LANGUAGE_NAMES: Record<string, string> = {
    en: t('dashboard.localization.en'),
    tr: t('dashboard.localization.tr'),
}

export function localizedItems<T extends Localization>(
    localizations: T[],
    fields: { label: string; name: Exclude<keyof T, 'languageCode'> }[]
): DescriptionItem[] {
    return localizations.flatMap(localization =>
        fields.map(({ label, name }) => ({
            label: `${LANGUAGE_NAMES[localization.languageCode] ?? localization.languageCode}: ${label}`,
            value: String(localization[name]),
        }))
    )
}
