import type { DescriptionItem } from './DescriptionList'

import { languageName } from './localizedItems'
import { MediaThumb } from './MediaThumb'

interface MediaLocalization {
    imageUrl?: unknown
    languageCode: string
    videoUrl?: null | string | undefined
}

export function localizedMediaItems(
    localizations: MediaLocalization[],
    label: string
): DescriptionItem[] {
    return localizations.map(localization => ({
        label: `${languageName(localization.languageCode)}: ${label}`,
        value: (
            <MediaThumb
                image={localization.imageUrl}
                videoUrl={localization.videoUrl}
            />
        ),
    }))
}
