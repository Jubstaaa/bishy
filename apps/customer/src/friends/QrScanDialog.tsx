import { Button } from '@bishy/ui/components/button'
import {
    Dialog,
    DialogContent,
    DialogDescription,
    DialogHeader,
    DialogTitle,
    DialogTrigger,
} from '@bishy/ui/components/dialog'
import { QrCode } from 'lucide-react'
import { useState } from 'react'

import { t } from '@/copy'
import { QrScanner } from '@/friends/QrScanner'

export function QrScanDialog({
    label = t('customer.qr.scan'),
    onDetect,
}: {
    label?: string
    onDetect: (value: string) => void
}) {
    const [open, setOpen] = useState(false)
    return (
        <Dialog onOpenChange={setOpen} open={open}>
            <DialogTrigger asChild>
                <Button type="button" variant="outline">
                    <QrCode />
                    {label}
                </Button>
            </DialogTrigger>
            <DialogContent>
                <DialogHeader>
                    <DialogTitle>{t('customer.qr.scanTitle')}</DialogTitle>
                    <DialogDescription>
                        {t('customer.qr.scannerTip')}
                    </DialogDescription>
                </DialogHeader>
                <QrScanner
                    onDetect={value => {
                        setOpen(false)
                        onDetect(value)
                    }}
                />
            </DialogContent>
        </Dialog>
    )
}
