import { Button } from '@bishy/ui/components/button'
import { CloudUpload } from 'lucide-react'
import { useDropzone } from 'react-dropzone'

export function FileDropZone({
    accept,
    browseLabel,
    dropLabel,
    hint,
    inputLabel,
    onFile,
}: {
    accept: string
    browseLabel: string
    dropLabel: string
    hint: string
    inputLabel: string
    onFile: (file: File) => void
}) {
    const { getInputProps, getRootProps, isDragActive, open } = useDropzone({
        accept: { [accept]: [] },
        multiple: false,
        noClick: true,
        noKeyboard: true,
        onDropAccepted: ([file]) => {
            if (file) onFile(file)
        },
    })
    return (
        <div
            {...getRootProps({
                className: `flex flex-col items-center gap-3 rounded-xl border border-dashed px-6 py-5 text-center transition-colors ${isDragActive ? 'border-primary bg-primary/5' : 'bg-background'}`,
            })}>
            <span className="flex size-10 items-center justify-center rounded-lg border bg-muted text-muted-foreground">
                <CloudUpload aria-hidden className="size-5" />
            </span>
            <input {...getInputProps()} aria-label={inputLabel} />
            <div className="flex flex-col gap-1">
                <p className="flex items-center justify-center gap-1 text-sm">
                    <Button
                        className="h-auto p-0"
                        onClick={open}
                        type="button"
                        variant="link">
                        {browseLabel}
                    </Button>
                    <span className="text-muted-foreground max-md:hidden">
                        {dropLabel}
                    </span>
                </p>
                <p className="text-xs text-muted-foreground">{hint}</p>
            </div>
        </div>
    )
}
