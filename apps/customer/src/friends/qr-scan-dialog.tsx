import { ModalDialog } from '@bishy/dashboard'
import { Button } from '@bishy/ui/components/button'
import { QrCode } from 'lucide-react'
import { useState } from 'react'

import { t } from '@/copy'
import { QrScanner } from '@/friends/qr-scanner'

export function QrScanDialog({
    label = t('customer.qr.scan'),
    onDetect,
}: {
    label?: string
    onDetect: (value: string) => void
}) {
    const [open, setOpen] = useState(false)
    return (
        <ModalDialog
            className="sm:max-w-md"
            description={t('customer.qr.scannerTip')}
            onOpenChange={setOpen}
            open={open}
            title={t('customer.qr.scanTitle')}
            trigger={
                <Button type="button" variant="outline">
                    <QrCode data-icon="inline-start" />
                    {label}
                </Button>
            }>
            <QrScanner
                onDetect={value => {
                    setOpen(false)
                    onDetect(value)
                }}
            />
        </ModalDialog>
    )
}
