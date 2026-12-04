import { t } from '../copy'
import { thumbnailUrlOf } from './image-url'

export function ImageThumb({ image }: { image: unknown }) {
    const url = thumbnailUrlOf(image)
    return url ? (
        <img
            alt=""
            className="size-10 rounded-md bg-muted object-contain"
            height={40}
            src={url}
            width={40}
        />
    ) : (
        <span className="text-muted-foreground">
            {t('dashboard.image.none')}
        </span>
    )
}
