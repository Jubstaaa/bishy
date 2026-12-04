import { customerTransferRequestDenyTransferRequestMutation } from '@bishy/api'
import { ConfirmDialog, notify, SwitchItem } from '@bishy/dashboard'
import { apiErrorMessage } from '@bishy/dashboard/kit'
import { Button } from '@bishy/ui/components/button'
import { useMutation, useQueryClient } from '@tanstack/react-query'
import { useState } from 'react'

import { t } from '@/copy'

export function DenyRequestButton({
    id,
    onDenied,
}: {
    id: string
    onDenied?: () => void
}) {
    const queryClient = useQueryClient()
    const [blocksSender, setBlocksSender] = useState(false)
    const deny = useMutation({
        ...customerTransferRequestDenyTransferRequestMutation(),
        onError: (error: Error) => {
            notify({ message: apiErrorMessage(error), type: 'error' })
        },
        onSuccess: async () => {
            notify({
                message: t('customer.requests.denied'),
                type: 'success',
            })
            await queryClient.invalidateQueries()
            onDenied?.()
        },
    })
    return (
        <ConfirmDialog
            confirmLabel={t('customer.requests.deny')}
            description={t('customer.requests.denyDescription')}
            extra={
                <SwitchItem
                    checked={blocksSender}
                    label={t('customer.requests.denyBlock')}
                    onCheckedChange={setBlocksSender}
                />
            }
            onConfirm={() => {
                deny.mutate({
                    body: { canResendRequest: !blocksSender },
                    path: { id },
                })
            }}
            title={t('customer.requests.denyTitle')}>
            <Button type="button" variant="outline">
                {t('customer.requests.deny')}
            </Button>
        </ConfirmDialog>
    )
}
