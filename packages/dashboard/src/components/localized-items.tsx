import type { DescriptionItem } from './description-list'

import { t } from '../copy'
import { ImageThumb } from './image-thumb'

interface Localization {
    languageCode: string
}

const LANGUAGE_NAMES: Record<string, string> = {
    en: t('dashboard.localization.en'),
    tr: t('dashboard.localization.tr'),
}

export function localizedItems<T extends Localization>(
    localizations: T[],
    fields: {
        image?: boolean
        label: string
        name: Exclude<keyof T, 'languageCode'>
    }[]
): DescriptionItem[] {
    return localizations.flatMap(localization =>
        fields.map(({ image, label, name }) => ({
            label: `${LANGUAGE_NAMES[localization.languageCode] ?? localization.languageCode}: ${label}`,
            value:
                image === true ? (
                    <ImageThumb image={localization[name]} />
                ) : (
                    String(localization[name])
                ),
        }))
    )
}
