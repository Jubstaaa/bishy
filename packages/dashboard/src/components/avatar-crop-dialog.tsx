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
import { useEffect, useMemo, useState } from 'react'
import Cropper, { type Area } from 'react-easy-crop'

import { t } from '../copy'
import { cropImage } from './crop-image'
import { PendingButton } from './pending-button'

const CENTER = { x: 0, y: 0 }
const MIN_ZOOM = 1
const MAX_ZOOM = 3

export function AvatarCropDialog({
    file,
    isPending,
    onClose,
    onCrop,
}: {
    file: File | undefined
    isPending: boolean
    onClose: () => void
    onCrop: (dataUrl: string) => void
}) {
    const source = useObjectUrl(file)
    const [crop, setCrop] = useState(CENTER)
    const [zoom, setZoom] = useState(MIN_ZOOM)
    const [area, setArea] = useState<Area>()
    return (
        <Dialog
            onOpenChange={open => {
                if (!open) onClose()
            }}
            open={file !== undefined}>
            <DialogContent>
                <DialogHeader>
                    <DialogTitle>
                        {t('dashboard.profile.avatar.cropTitle')}
                    </DialogTitle>
                    <DialogDescription>
                        {t('dashboard.profile.avatar.cropDescription')}
                    </DialogDescription>
                </DialogHeader>
                <div className="relative h-72 overflow-hidden rounded-md bg-muted">
                    {source ? (
                        <Cropper
                            aspect={1}
                            crop={crop}
                            cropShape="round"
                            image={source}
                            maxZoom={MAX_ZOOM}
                            minZoom={MIN_ZOOM}
                            onCropChange={setCrop}
                            onCropComplete={(_, pixels) => {
                                setArea(pixels)
                            }}
                            onZoomChange={setZoom}
                            showGrid={false}
                            zoom={zoom}
                        />
                    ) : null}
                </div>
                <Slider
                    aria-label={t('dashboard.profile.avatar.zoom')}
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
                            {t('dashboard.profile.avatar.cancel')}
                        </Button>
                    </DialogClose>
                    <PendingButton
                        disabled={!source || !area}
                        isPending={isPending}
                        onClick={() => {
                            if (source && area)
                                void cropImage(source, area).then(onCrop)
                        }}
                        type="button">
                        {t('dashboard.profile.avatar.save')}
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
