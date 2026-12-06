import { FileType } from '@bishy/api'
import { Label } from '@bishy/ui/components/label'
import { RadioGroup, RadioGroupItem } from '@bishy/ui/components/radio-group'
import { useEffect, useId } from 'react'
import {
    type Control,
    type FieldPath,
    type FieldValues,
    useController,
} from 'react-hook-form'

import { t } from '../copy'
import { ImageFormField } from './image-form-field'
import { VideoFormField } from './video-form-field'

const KINDS = [
    { label: t('dashboard.media.image'), value: FileType.IMAGE },
    { label: t('dashboard.media.video'), value: FileType.VIDEO },
]

export function MediaFormField<T extends FieldValues>({
    aspect,
    control,
    imageUrlName,
    label,
    name,
    typeName,
    videoUrlName,
}: {
    aspect: number
    control: Control<T>
    imageUrlName: FieldPath<T>
    label: string
    name: FieldPath<T>
    typeName: FieldPath<T>
    videoUrlName: FieldPath<T>
}) {
    const id = useId()
    const { field: type } = useController({ control, name: typeName })
    const { field: file } = useController({ control, name })
    const { field: videoUrl } = useController({ control, name: videoUrlName })
    const hasVideo = typeof videoUrl.value === 'string' && videoUrl.value !== ''
    const { onChange: setType, value: kind } = type
    useEffect(() => {
        if (kind === undefined)
            setType(hasVideo ? FileType.VIDEO : FileType.IMAGE)
    }, [hasVideo, kind, setType])
    return (
        <div className="flex flex-col gap-3">
            <RadioGroup
                aria-label={t('dashboard.media.kind', { label })}
                className="flex gap-6"
                name={type.name}
                onValueChange={next => {
                    setType(Number(next))
                    file.onChange(undefined)
                }}
                value={String(kind)}>
                {KINDS.map(option => (
                    <div className="flex items-center gap-2" key={option.value}>
                        <RadioGroupItem
                            id={`${id}-${String(option.value)}`}
                            value={String(option.value)}
                        />
                        <Label htmlFor={`${id}-${String(option.value)}`}>
                            {option.label}
                        </Label>
                    </div>
                ))}
            </RadioGroup>
            {kind === FileType.VIDEO ? (
                <VideoFormField
                    control={control}
                    currentName={videoUrlName}
                    label={label}
                    name={name}
                />
            ) : (
                <ImageFormField
                    aspect={aspect}
                    control={control}
                    currentName={imageUrlName}
                    label={label}
                    name={name}
                />
            )}
        </div>
    )
}
