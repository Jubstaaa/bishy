import type { Control, FieldPath, FieldValues } from 'react-hook-form'

import { TextFormField } from './fields'
import { ImageFormField } from './image-form-field'
import { MediaFormField } from './media-form-field'

export interface LocalizedField {
    imageAspect?: number
    imageUrlField?: string
    label: string
    multiline?: boolean
    name: string
    videoUrlField?: string
}

export function LocalizedInput<T extends FieldValues>({
    control,
    field,
    prefix,
}: {
    control: Control<T>
    field: LocalizedField
    prefix: string
}) {
    const path = (key: string) => `${prefix}.${key}` as FieldPath<T>
    const name = path(field.name)
    const imageUrlName = path(field.imageUrlField ?? `${field.name}Url`)
    if (field.imageAspect === undefined)
        return (
            <TextFormField
                control={control}
                label={field.label}
                multiline={field.multiline === true}
                name={name}
            />
        )
    if (field.videoUrlField !== undefined)
        return (
            <MediaFormField
                aspect={field.imageAspect}
                control={control}
                imageUrlName={imageUrlName}
                label={field.label}
                name={name}
                typeName={path('fileType')}
                videoUrlName={path(field.videoUrlField)}
            />
        )
    return (
        <ImageFormField
            aspect={field.imageAspect}
            control={control}
            currentName={imageUrlName}
            label={field.label}
            name={name}
        />
    )
}
