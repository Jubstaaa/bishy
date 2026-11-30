import type { ReactNode } from 'react'

import { ConfirmDialog, notify, PendingButton } from '@bishy/dashboard'
import { CanAccess } from '@refinedev/core'
import { useMutation } from '@tanstack/react-query'
import { z } from 'zod'

const errorSchema = z.object({ error: z.string() })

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
            const parsed = errorSchema.safeParse(error)
            notify({
                message: parsed.success ? parsed.data.error : error.message,
                type: 'error',
            })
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
