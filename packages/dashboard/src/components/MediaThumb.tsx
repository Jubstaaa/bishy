import { t } from '../copy'
import { ImageThumb } from './ImageThumb'

export function MediaThumb({
    image,
    videoUrl,
}: {
    image: unknown
    videoUrl?: null | string | undefined
}) {
    return videoUrl ? (
        <a
            className="text-sm underline underline-offset-4"
            href={videoUrl}
            rel="noreferrer"
            target="_blank">
            {t('dashboard.media.video')}
        </a>
    ) : (
        <ImageThumb image={image} />
    )
}
