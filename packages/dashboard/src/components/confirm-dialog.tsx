import type { ReactElement, ReactNode } from 'react'

import {
    AlertDialog,
    AlertDialogAction,
    AlertDialogCancel,
    AlertDialogContent,
    AlertDialogDescription,
    AlertDialogFooter,
    AlertDialogHeader,
    AlertDialogTitle,
    AlertDialogTrigger,
} from '@bishy/ui/components/alert-dialog'

import { t } from '../copy'

export function ConfirmDialog({
    children,
    confirmLabel = t('dashboard.confirm.delete'),
    description = t('dashboard.confirm.deleteDescription'),
    extra,
    onConfirm,
    onOpenChange,
    open,
    title = t('dashboard.confirm.deleteTitle'),
    variant = 'destructive',
}: {
    children?: ReactElement
    confirmLabel?: string
    description?: string
    extra?: ReactNode
    onConfirm: () => void
    onOpenChange?: (open: boolean) => void
    open?: boolean
    title?: string
    variant?: 'default' | 'destructive'
}) {
    return (
        <AlertDialog onOpenChange={onOpenChange} open={open}>
            {children ? (
                <AlertDialogTrigger asChild>{children}</AlertDialogTrigger>
            ) : null}
            <AlertDialogContent>
                <AlertDialogHeader>
                    <AlertDialogTitle>{title}</AlertDialogTitle>
                    <AlertDialogDescription>
                        {description}
                    </AlertDialogDescription>
                </AlertDialogHeader>
                {extra}
                <AlertDialogFooter>
                    <AlertDialogCancel>
                        {t('dashboard.confirm.cancel')}
                    </AlertDialogCancel>
                    <AlertDialogAction onClick={onConfirm} variant={variant}>
                        {confirmLabel}
                    </AlertDialogAction>
                </AlertDialogFooter>
            </AlertDialogContent>
        </AlertDialog>
    )
}
