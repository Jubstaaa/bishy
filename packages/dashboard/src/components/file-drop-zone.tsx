import { Button } from '@bishy/ui/components/button'
import {
    FileUpload,
    FileUploadDropzone,
    FileUploadTrigger,
} from '@bishy/ui/components/file-upload'
import { Upload } from 'lucide-react'

const NO_FILES: File[] = []

export function FileDropZone({
    accept,
    browseLabel,
    dropLabel,
    hint,
    inputLabel,
    maxSize,
    onFile,
    onReject,
}: {
    accept: string
    browseLabel: string
    dropLabel: string
    hint: string
    inputLabel: string
    maxSize?: number
    onFile: (file: File) => void
    onReject?: (file: File, message: string) => void
}) {
    return (
        <FileUpload
            accept={accept}
            aria-label={inputLabel}
            maxSize={maxSize}
            onAccept={([file]) => {
                if (file) onFile(file)
            }}
            onFileReject={onReject}
            value={NO_FILES}>
            <FileUploadDropzone aria-label={inputLabel}>
                <div className="flex flex-col items-center gap-1 text-center">
                    <div className="flex items-center justify-center rounded-full border p-2.5">
                        <Upload
                            aria-hidden
                            className="size-6 text-muted-foreground"
                        />
                    </div>
                    <p className="text-sm font-medium">{dropLabel}</p>
                    <p className="text-xs text-muted-foreground">{hint}</p>
                </div>
                <FileUploadTrigger asChild>
                    <Button className="mt-2 w-fit" size="sm" variant="outline">
                        {browseLabel}
                    </Button>
                </FileUploadTrigger>
            </FileUploadDropzone>
        </FileUpload>
    )
}
