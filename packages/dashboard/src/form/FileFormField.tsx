import { Button } from '@bishy/ui/components/button'
import { Field, FieldLabel } from '@bishy/ui/components/field'
import { Input } from '@bishy/ui/components/input'
import { useEffect, useState } from 'react'
import {
    type Control,
    type FieldPath,
    type FieldValues,
    useController,
} from 'react-hook-form'
import { z } from 'zod'

import { imageUrlOf } from '../components/imageUrl'
import { MediaThumb } from '../components/MediaThumb'
import { t } from '../copy'

const DATA_URL_PREFIX = /^data:[^,]*,/u
const IMAGE = 0
const VIDEO = 1

const textSchema = z.string()

export function FileFormField<T extends FieldValues>({
    control,
    label,
    path,
}: {
    control: Control<T>
    label: string
    path: string
}) {
    const at = (key: string) => `${path}.${key}` as FieldPath<T>
    const { field } = useController({ control, name: at('file') })
    const { field: type } = useController({ control, name: at('fileType') })
    const { field: image } = useController({ control, name: at('imageUrl') })
    const { field: video } = useController({ control, name: at('videoUrl') })
    const [picked, setPicked] = useState<null | string>(null)
    const currentImage = imageUrlOf(image.value)
    const currentVideo = textSchema.safeParse(video.value).data
    const { onChange, value } = field
    const { onChange: onTypeChange, value: fileType } = type
    useEffect(() => {
        if (typeof fileType !== 'number') onTypeChange(IMAGE)
        if (value !== undefined) return
        if (currentVideo) {
            onChange(currentVideo)
            onTypeChange(VIDEO)
        } else if (currentImage) {
            onChange(currentImage)
            onTypeChange(IMAGE)
        }
    }, [currentImage, currentVideo, fileType, onChange, onTypeChange, value])
    const text = textSchema.catch('').parse(value)
    const isCurrent = text.startsWith('http')
    return (
        <Field>
            <FieldLabel htmlFor={field.name}>{label}</FieldLabel>
            {isCurrent ? (
                <MediaThumb
                    image={image.value}
                    videoUrl={fileType === VIDEO ? text : undefined}
                />
            ) : null}
            {picked ? (
                <p className="text-sm text-muted-foreground">
                    {t('dashboard.media.picked', { name: picked })}
                </p>
            ) : null}
            <div className="flex items-center gap-2">
                <Input
                    accept="image/*,video/*"
                    id={field.name}
                    onChange={event => {
                        const file = event.target.files?.[0]
                        if (!file) return
                        const reader = new FileReader()
                        reader.addEventListener('load', () => {
                            onChange(
                                textSchema
                                    .catch('')
                                    .parse(reader.result)
                                    .replace(DATA_URL_PREFIX, '')
                            )
                            onTypeChange(
                                file.type.startsWith('video/') ? VIDEO : IMAGE
                            )
                            setPicked(file.name)
                        })
                        reader.readAsDataURL(file)
                    }}
                    type="file"
                />
                {text ? (
                    <Button
                        onClick={() => {
                            onChange('')
                            setPicked(null)
                        }}
                        type="button"
                        variant="ghost">
                        {t('dashboard.media.remove')}
                    </Button>
                ) : null}
            </div>
        </Field>
    )
}
