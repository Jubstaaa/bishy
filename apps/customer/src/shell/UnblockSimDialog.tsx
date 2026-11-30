import { authUserUnblockLine } from '@bishy/api'
import { notify } from '@bishy/dashboard'
import {
    AlertDialog,
    AlertDialogAction,
    AlertDialogCancel,
    AlertDialogContent,
    AlertDialogDescription,
    AlertDialogFooter,
    AlertDialogHeader,
    AlertDialogTitle,
} from '@bishy/ui/components/alert-dialog'
import { useState } from 'react'

import { t } from '@/copy'

export function UnblockSimDialog({
    onClose,
    phone,
}: {
    onClose: () => void
    phone: string
}) {
    const [isPending, setPending] = useState(false)
    const unblock = async () => {
        setPending(true)
        try {
            await authUserUnblockLine({
                query: { phone },
                responseValidator: () => Promise.resolve(),
            })
            notify({
                message: t('customer.login.unblock.done'),
                type: 'success',
            })
        } catch (error) {
            notify({
                message:
                    error instanceof Error
                        ? error.message
                        : t('customer.money.error'),
                type: 'error',
            })
        } finally {
            setPending(false)
            onClose()
        }
    }
    return (
        <AlertDialog
            onOpenChange={open => {
                if (!open) onClose()
            }}
            open>
            <AlertDialogContent>
                <AlertDialogHeader>
                    <AlertDialogTitle>
                        {t('customer.login.unblock.title')}
                    </AlertDialogTitle>
                    <AlertDialogDescription>
                        {t('customer.login.unblock.description')}
                    </AlertDialogDescription>
                </AlertDialogHeader>
                <AlertDialogFooter>
                    <AlertDialogCancel disabled={isPending}>
                        {t('customer.login.unblock.cancel')}
                    </AlertDialogCancel>
                    <AlertDialogAction
                        disabled={isPending}
                        onClick={event => {
                            event.preventDefault()
                            void unblock()
                        }}>
                        {t('customer.login.unblock.confirm')}
                    </AlertDialogAction>
                </AlertDialogFooter>
            </AlertDialogContent>
        </AlertDialog>
    )
}
