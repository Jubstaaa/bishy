import { notify } from '@bishy/dashboard'
import { Button } from '@bishy/ui/components/button'
import { QRCodeSVG } from 'qrcode.react'

export function QrCard({
    copied,
    copy,
    label,
    share,
    shareText,
    url,
}: {
    copied: string
    copy: string
    label: string
    share: string
    shareText: string
    url: string
}) {
    return (
        <div className="flex max-w-sm flex-col items-center gap-4 rounded-2xl bg-ui-primary p-6 ring-1 ring-ui-secondary">
            <div className="rounded-xl bg-white p-3">
                <QRCodeSVG level="Q" role="img" title={label} value={url} />
            </div>
            <p className="text-sm break-all text-tertiary">{url}</p>
            <div className="flex flex-wrap justify-center gap-2">
                <Button
                    onClick={() => {
                        void navigator.clipboard.writeText(url).then(() => {
                            notify({ message: copied, type: 'success' })
                        })
                    }}
                    type="button"
                    variant="outline">
                    {copy}
                </Button>
                {typeof navigator.share === 'function' ? (
                    <Button
                        onClick={() => {
                            void navigator.share({ text: shareText })
                        }}
                        type="button">
                        {share}
                    </Button>
                ) : null}
            </div>
        </div>
    )
}
