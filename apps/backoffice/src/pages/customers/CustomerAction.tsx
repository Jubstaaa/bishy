import type { ReactNode } from 'react'

import { ConfirmDialog, notify, PendingButton } from '@bishy/dashboard'
import { apiErrorMessage } from '@bishy/dashboard/kit'
import { CanAccess } from '@refinedev/core'
import { useMutation } from '@tanstack/react-query'

export function CustomerAction({
    children,
    confirmation,
    resource,
    run,
    success,
}: {
    children: ReactNode
    confirmation: { confirmLabel: string; description: string; title: string }
    resource: string
    run: () => Promise<unknown>
    success: string
}) {
    const { isPending, mutate } = useMutation({
        mutationFn: run,
        onError: error => {
            notify({ message: apiErrorMessage(error), type: 'error' })
        },
        onSuccess: () => {
            notify({ message: success, type: 'success' })
        },
    })
    return (
        <CanAccess action="create" resource={resource}>
            <ConfirmDialog
                {...confirmation}
                onConfirm={() => {
                    mutate()
                }}
                variant="default">
                <PendingButton color="secondary" isPending={isPending}>
                    {children}
                </PendingButton>
            </ConfirmDialog>
        </CanAccess>
    )
}
