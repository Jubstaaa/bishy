import { Button } from '@bishy/ui/components/button'
import {
    Dialog,
    DialogClose,
    DialogContent,
    DialogDescription,
    DialogFooter,
    DialogHeader,
    DialogTitle,
} from '@bishy/ui/components/dialog'
import { Slider } from '@bishy/ui/components/slider'
import { useEffect, useMemo, useRef, useState } from 'react'
import Cropper, { type Area } from 'react-easy-crop'

import { t } from '../copy'
import { cropImage } from './crop-image'
import { PendingButton } from './pending-button'

const CENTER = { x: 0, y: 0 }
const MIN_ZOOM = 1
const MAX_ZOOM = 3

export function ImageCropDialog({
    aspect,
    file,
    isPending,
    maxSide,
    onClose,
    onCrop,
    round = false,
}: {
    aspect: number
    file: File | undefined
    isPending: boolean
    maxSide: number
    onClose: () => void
    onCrop: (dataUrl: string) => void
    round?: boolean
}) {
    const source = useObjectUrl(file)
    const [crop, setCrop] = useState(CENTER)
    const [zoom, setZoom] = useState(MIN_ZOOM)
    const [area, setArea] = useState<Area>()
    const image = useRef<HTMLImageElement | null>(null)
    return (
        <Dialog
            onOpenChange={open => {
                if (!open) onClose()
            }}
            open={file !== undefined}>
            <DialogContent>
                <DialogHeader>
                    <DialogTitle>{t('dashboard.image.crop.title')}</DialogTitle>
                    <DialogDescription>
                        {t('dashboard.image.crop.description')}
                    </DialogDescription>
                </DialogHeader>
                <div className="relative h-72 overflow-hidden rounded-md bg-muted">
                    {source ? (
                        <Cropper
                            aspect={aspect}
                            crop={crop}
                            cropShape={round ? 'round' : 'rect'}
                            image={source}
                            maxZoom={MAX_ZOOM}
                            minZoom={MIN_ZOOM}
                            onCropChange={setCrop}
                            onCropComplete={(_, pixels) => {
                                setArea(pixels)
                            }}
                            onZoomChange={setZoom}
                            setImageRef={ref => {
                                image.current = ref.current
                            }}
                            showGrid={false}
                            zoom={zoom}
                        />
                    ) : null}
                </div>
                <Slider
                    aria-label={t('dashboard.image.crop.zoom')}
                    max={MAX_ZOOM}
                    min={MIN_ZOOM}
                    onValueChange={([value]) => {
                        if (value !== undefined) setZoom(value)
                    }}
                    step={0.01}
                    value={[zoom]}
                />
                <DialogFooter>
                    <DialogClose asChild>
                        <Button type="button" variant="outline">
                            {t('dashboard.image.crop.cancel')}
                        </Button>
                    </DialogClose>
                    <PendingButton
                        disabled={!area}
                        isPending={isPending}
                        onClick={() => {
                            if (image.current && area)
                                onCrop(cropImage(image.current, area, maxSide))
                        }}
                        type="button">
                        {t('dashboard.image.crop.save')}
                    </PendingButton>
                </DialogFooter>
            </DialogContent>
        </Dialog>
    )
}

function useObjectUrl(file: File | undefined): string | undefined {
    const url = useMemo(
        () => (file ? URL.createObjectURL(file) : undefined),
        [file]
    )
    useEffect(
        () => () => {
            if (url) URL.revokeObjectURL(url)
        },
        [url]
    )
    return url
}
