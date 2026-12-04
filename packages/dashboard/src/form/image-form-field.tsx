import { Button } from '@bishy/ui/components/button'
import { useEffect } from 'react'
import {
    type Control,
    type FieldPath,
    type FieldValues,
    useController,
} from 'react-hook-form'
import { z } from 'zod'

import { FileDropZone } from '../components/file-drop-zone'
import { imageUrlOf } from '../components/image-url'
import { t } from '../copy'
import { uploadLabels } from '../kit-labels'

const DATA_URL_PREFIX = /^data:[^,]*,/u

const textSchema = z.string()

export function ImageFormField<T extends FieldValues>({
    control,
    label,
    name,
}: {
    control: Control<T>
    label: string
    name: FieldPath<T>
}) {
    const { field } = useController({ control, name })
    const currentName = `${name}Url` as FieldPath<T>
    const { field: current } = useController({ control, name: currentName })
    const currentUrl = imageUrlOf(current.value)
    const { onChange, value: fieldValue } = field
    useEffect(() => {
        if (currentUrl && fieldValue === undefined) onChange(currentUrl)
    }, [currentUrl, fieldValue, onChange])
    const value = textSchema.catch('').parse(fieldValue)
    const preview = value.startsWith('http')
        ? value
        : value
          ? `data:image/*;base64,${value}`
          : undefined
    return (
        <div className="flex flex-col gap-1.5">
            <span className="text-sm font-medium text-foreground">{label}</span>
            {preview ? (
                <img
                    alt=""
                    className="size-24 rounded-md bg-muted object-contain"
                    height={96}
                    src={preview}
                    width={96}
                />
            ) : null}
            <FileDropZone
                {...uploadLabels}
                accept="image/*"
                hint={t('dashboard.image.hint')}
                inputLabel={label}
                onFile={file => {
                    const reader = new FileReader()
                    reader.addEventListener('load', () => {
                        onChange(
                            textSchema
                                .catch('')
                                .parse(reader.result)
                                .replace(DATA_URL_PREFIX, '')
                        )
                    })
                    reader.readAsDataURL(file)
                }}
            />
            {value ? (
                <Button
                    onClick={() => {
                        onChange('')
                    }}
                    type="button"
                    variant="ghost">
                    {t('dashboard.image.remove')}
                </Button>
            ) : null}
        </div>
    )
}
