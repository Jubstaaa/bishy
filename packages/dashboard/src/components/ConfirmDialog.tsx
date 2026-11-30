import type { ReactNode } from 'react'

import { AlertDialog, Button } from '@heroui/react'

import { t } from '../copy'

export function ConfirmDialog({
    children,
    confirmLabel = t('dashboard.confirm.delete'),
    description = t('dashboard.confirm.deleteDescription'),
    isPending = false,
    onConfirm,
    title = t('dashboard.confirm.deleteTitle'),
}: {
    children: ReactNode
    confirmLabel?: string
    description?: string
    isPending?: boolean
    onConfirm: () => void
    title?: string
}) {
    return (
        <AlertDialog>
            {children}
            <AlertDialog.Backdrop>
                <AlertDialog.Container>
                    <AlertDialog.Dialog className="sm:max-w-[400px]">
                        <AlertDialog.CloseTrigger />
                        <AlertDialog.Header>
                            <AlertDialog.Icon status="danger" />
                            <AlertDialog.Heading>{title}</AlertDialog.Heading>
                        </AlertDialog.Header>
                        <AlertDialog.Body>
                            <p>{description}</p>
                        </AlertDialog.Body>
                        <AlertDialog.Footer>
                            <Button slot="close" variant="tertiary">
                                {t('dashboard.confirm.cancel')}
                            </Button>
                            <Button
                                isPending={isPending}
                                onPress={onConfirm}
                                slot="close"
                                variant="danger">
                                {confirmLabel}
                            </Button>
                        </AlertDialog.Footer>
                    </AlertDialog.Dialog>
                </AlertDialog.Container>
            </AlertDialog.Backdrop>
        </AlertDialog>
    )
}
