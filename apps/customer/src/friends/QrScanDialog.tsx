import {
    Button,
    Dialog,
    DialogTrigger,
    Modal,
    ModalOverlay,
} from '@bishy/ui/kit'
import { QrCode01 } from '@untitledui/icons'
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
        <DialogTrigger isOpen={open} onOpenChange={setOpen}>
            <Button color="secondary" iconLeading={QrCode01} type="button">
                {label}
            </Button>
            <ModalOverlay isDismissable>
                <Modal className="max-w-md">
                    <Dialog aria-label={t('customer.qr.scanTitle')}>
                        <div className="flex flex-col gap-4 p-6">
                            <div className="flex flex-col gap-1">
                                <h2 className="text-lg font-semibold text-ui-primary">
                                    {t('customer.qr.scanTitle')}
                                </h2>
                                <p className="text-sm text-tertiary">
                                    {t('customer.qr.scannerTip')}
                                </p>
                            </div>
                            <QrScanner
                                onDetect={value => {
                                    setOpen(false)
                                    onDetect(value)
                                }}
                            />
                        </div>
                    </Dialog>
                </Modal>
            </ModalOverlay>
        </DialogTrigger>
    )
}
