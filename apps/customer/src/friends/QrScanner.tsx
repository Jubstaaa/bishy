import type { IScannerError } from '@yudiel/react-qr-scanner'

import { Field, FieldLabel } from '@bishy/ui/components/field'
import { Input } from '@bishy/ui/components/input'
import { Scanner } from '@yudiel/react-qr-scanner'
import { BarcodeDetector, prepareZXingModule } from 'barcode-detector/ponyfill'
import { useState } from 'react'
import wasmUrl from 'zxing-wasm/reader/zxing_reader.wasm?url'

import { t } from '@/copy'

prepareZXingModule({
    fireImmediately: false,
    overrides: {
        locateFile: (path: string, prefix: string) =>
            path.endsWith('.wasm') ? wasmUrl : prefix + path,
    },
})

const CAMERA_MESSAGES: Partial<Record<IScannerError['kind'], string>> = {
    'in-use': t('customer.qr.cameraBusy'),
    'no-camera': t('customer.qr.cameraMissing'),
    'permission-denied': t('customer.qr.cameraDenied'),
}

export function QrScanner({
    onDetect,
    paused = false,
}: {
    onDetect: (value: string) => void
    paused?: boolean
}) {
    const [cameraProblem, setCameraProblem] = useState<null | string>(null)
    const [imageProblem, setImageProblem] = useState(false)
    const readImage = async (file: File) => {
        const [code] = await new BarcodeDetector({
            formats: ['qr_code'],
        }).detect(file)
        setImageProblem(!code)
        if (code) onDetect(code.rawValue)
    }
    return (
        <div className="flex flex-col gap-3">
            {cameraProblem ? (
                <p role="alert">{cameraProblem}</p>
            ) : (
                <Scanner
                    formats={['qr_code']}
                    onError={error => {
                        setCameraProblem(
                            CAMERA_MESSAGES[error.kind] ??
                                t('customer.qr.cameraUnavailable')
                        )
                    }}
                    onScan={([code]) => {
                        if (code) onDetect(code.rawValue)
                    }}
                    paused={paused}
                    sound={false}
                />
            )}
            <Field>
                <FieldLabel htmlFor="qr-image">
                    {t('customer.qr.image.label')}
                </FieldLabel>
                <Input
                    accept="image/*"
                    id="qr-image"
                    onChange={event => {
                        const file = event.target.files?.[0]
                        if (file) void readImage(file)
                    }}
                    type="file"
                />
            </Field>
            {imageProblem ? (
                <p role="alert">{t('customer.qr.image.notFound')}</p>
            ) : null}
        </div>
    )
}
