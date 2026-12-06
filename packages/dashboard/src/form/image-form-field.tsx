import { Button } from '@bishy/ui/components/button'
import { FileUpload, FileUploadTrigger } from '@bishy/ui/components/file-upload'
import { useEffect, useState } from 'react'
import {
    type Control,
    type FieldPath,
    type FieldValues,
    useController,
} from 'react-hook-form'
import { z } from 'zod'

import { FileDropZone } from '../components/file-drop-zone'
import { ImageCropDialog } from '../components/image-crop-dialog'
import { imageUrlOf } from '../components/image-url'
import { t } from '../copy'
import { uploadLabels } from '../kit-labels'

const ACCEPTED_IMAGES = 'image/png,image/jpeg,image/webp'
const DATA_URL_PREFIX = /^data:[^,]*,/u
const MAX_SIDE = 1600
const NO_FILES: File[] = []

const textSchema = z.string()

export function ImageFormField<T extends FieldValues>({
    aspect,
    control,
    currentName,
    label,
    name,
}: {
    aspect: number
    control: Control<T>
    currentName?: FieldPath<T>
    label: string
    name: FieldPath<T>
}) {
    const { field } = useController({ control, name })
    const { field: current } = useController({
        control,
        name: currentName ?? (`${name}Url` as FieldPath<T>),
    })
    const currentUrl = imageUrlOf(current.value)
    const { onChange, value: fieldValue } = field
    const [file, setFile] = useState<File>()
    useEffect(() => {
        if (currentUrl && fieldValue === undefined) onChange(currentUrl)
    }, [currentUrl, fieldValue, onChange])
    const value = textSchema.catch('').parse(fieldValue)
    const preview = value.startsWith('http')
        ? value
        : value
          ? `data:image/webp;base64,${value}`
          : undefined
    return (
        <div className="flex flex-col gap-1.5">
            <span className="text-sm font-medium text-foreground">{label}</span>
            {preview ? (
                <div className="flex items-end gap-3">
                    <img
                        alt=""
                        className="max-h-40 w-auto rounded-md border bg-muted object-contain"
                        src={preview}
                        style={{ aspectRatio: aspect }}
                    />
                    <div className="flex flex-col gap-2">
                        <FileUpload
                            accept={ACCEPTED_IMAGES}
                            label={label}
                            onAccept={([picked]) => {
                                setFile(picked)
                            }}
                            value={NO_FILES}>
                            <FileUploadTrigger asChild>
                                <Button size="sm" variant="outline">
                                    {t('dashboard.image.change')}
                                </Button>
                            </FileUploadTrigger>
                        </FileUpload>
                        <Button
                            onClick={() => {
                                onChange('')
                            }}
                            size="sm"
                            type="button"
                            variant="ghost">
                            {t('dashboard.image.remove')}
                        </Button>
                    </div>
                </div>
            ) : (
                <FileDropZone
                    {...uploadLabels}
                    accept={ACCEPTED_IMAGES}
                    hint={t('dashboard.image.hint')}
                    inputLabel={label}
                    onFile={setFile}
                />
            )}
            <ImageCropDialog
                aspect={aspect}
                file={file}
                isPending={false}
                key={
                    file ? `${file.name}-${String(file.lastModified)}` : 'none'
                }
                maxSide={MAX_SIDE}
                onClose={() => {
                    setFile(undefined)
                }}
                onCrop={dataUrl => {
                    onChange(dataUrl.replace(DATA_URL_PREFIX, ''))
                    setFile(undefined)
                }}
            />
        </div>
    )
}
