import type { ComponentProps, ReactNode } from 'react'

import {
    Button,
    Dialog,
    DialogTrigger,
    Modal,
    ModalOverlay,
} from '@bishy/ui/kit'
import { Pressable } from 'react-aria-components'

import { t } from '../copy'

export function ConfirmDialog({
    children,
    confirmLabel = t('dashboard.confirm.delete'),
    description = t('dashboard.confirm.deleteDescription'),
    extra,
    onConfirm,
    title = t('dashboard.confirm.deleteTitle'),
    variant = 'destructive',
}: {
    children: ComponentProps<typeof Pressable>['children']
    confirmLabel?: string
    description?: string
    extra?: ReactNode
    onConfirm: () => void
    title?: string
    variant?: 'default' | 'destructive'
}) {
    return (
        <DialogTrigger>
            <Pressable>{children}</Pressable>
            <ModalOverlay isDismissable>
                <Modal className="max-w-100">
                    <Dialog aria-label={title} role="alertdialog">
                        {({ close }) => (
                            <div className="flex flex-col gap-5 p-6">
                                <div className="flex flex-col gap-1">
                                    <h2 className="text-lg font-semibold text-ui-primary">
                                        {title}
                                    </h2>
                                    <p className="text-sm text-tertiary">
                                        {description}
                                    </p>
                                </div>
                                {extra}
                                <div className="grid grid-cols-2 gap-3">
                                    <Button
                                        color="secondary"
                                        onClick={close}
                                        size="lg">
                                        {t('dashboard.confirm.cancel')}
                                    </Button>
                                    <Button
                                        color={
                                            variant === 'destructive'
                                                ? 'primary-destructive'
                                                : 'primary'
                                        }
                                        onClick={() => {
                                            close()
                                            onConfirm()
                                        }}
                                        size="lg">
                                        {confirmLabel}
                                    </Button>
                                </div>
                            </div>
                        )}
                    </Dialog>
                </Modal>
            </ModalOverlay>
        </DialogTrigger>
    )
}
