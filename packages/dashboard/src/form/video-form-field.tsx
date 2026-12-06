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
import { readBase64 } from '../components/read-base64'
import { useObjectUrl } from '../components/use-object-url'
import { t } from '../copy'
import { uploadLabels } from '../kit-labels'
import { notify } from '../notify'

const ACCEPTED_VIDEOS = 'video/mp4'
const MAX_VIDEO_BYTES = 20 * 1024 * 1024
const NO_FILES: File[] = []

const urlSchema = z.url().optional().catch(undefined)

export function VideoFormField<T extends FieldValues>({
    control,
    currentName,
    label,
    name,
}: {
    control: Control<T>
    currentName: FieldPath<T>
    label: string
    name: FieldPath<T>
}) {
    const { field } = useController({ control, name })
    const { field: current } = useController({ control, name: currentName })
    const currentUrl = urlSchema.parse(current.value)
    const { onChange, value } = field
    const [picked, setPicked] = useState<File>()
    const pickedUrl = useObjectUrl(picked)
    useEffect(() => {
        if (currentUrl && value === undefined) onChange(currentUrl)
    }, [currentUrl, value, onChange])
    const preview = pickedUrl ?? urlSchema.parse(value)
    const accept = async (file: File) => {
        setPicked(file)
        onChange(await readBase64(file))
    }
    const reject = () => {
        notify({ message: t('dashboard.video.tooLarge'), type: 'error' })
    }
    return (
        <div className="flex flex-col gap-1.5">
            <span className="text-sm font-medium text-foreground">{label}</span>
            {preview ? (
                <div className="flex items-end gap-3">
                    <video
                        aria-label={label}
                        className="max-h-60 w-auto rounded-md border bg-muted"
                        controls
                        muted
                        preload="metadata"
                        src={preview}
                    />
                    <div className="flex flex-col gap-2">
                        <FileUpload
                            accept={ACCEPTED_VIDEOS}
                            label={label}
                            maxSize={MAX_VIDEO_BYTES}
                            onAccept={([file]) => {
                                if (file) void accept(file)
                            }}
                            onFileReject={reject}
                            value={NO_FILES}>
                            <FileUploadTrigger asChild>
                                <Button size="sm" variant="outline">
                                    {t('dashboard.video.change')}
                                </Button>
                            </FileUploadTrigger>
                        </FileUpload>
                        <Button
                            onClick={() => {
                                setPicked(undefined)
                                onChange('')
                            }}
                            size="sm"
                            type="button"
                            variant="ghost">
                            {t('dashboard.video.remove')}
                        </Button>
                    </div>
                </div>
            ) : (
                <FileDropZone
                    {...uploadLabels}
                    accept={ACCEPTED_VIDEOS}
                    hint={t('dashboard.video.hint')}
                    inputLabel={label}
                    maxSize={MAX_VIDEO_BYTES}
                    onFile={file => {
                        void accept(file)
                    }}
                    onReject={reject}
                />
            )}
        </div>
    )
}
