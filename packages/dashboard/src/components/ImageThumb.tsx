import { t } from '../copy'
import { thumbnailUrlOf } from './imageUrl'

export function ImageThumb({ image }: { image: unknown }) {
    const url = thumbnailUrlOf(image)
    return url ? (
        <img
            alt=""
            className="size-10 rounded-md bg-ui-secondary object-contain"
            height={40}
            src={url}
            width={40}
        />
    ) : (
        <span className="text-tertiary">{t('dashboard.image.none')}</span>
    )
}
