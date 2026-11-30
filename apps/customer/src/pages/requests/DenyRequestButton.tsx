import { customerTransferRequestDenyTransferRequestMutation } from '@bishy/api'
import { ConfirmDialog, notify } from '@bishy/dashboard'
import { apiErrorMessage } from '@bishy/dashboard/kit'
import { Button } from '@bishy/ui/components/button'
import { Field, FieldLabel } from '@bishy/ui/components/field'
import { Switch } from '@bishy/ui/components/switch'
import { useMutation, useQueryClient } from '@tanstack/react-query'
import { useId, useState } from 'react'

import { t } from '@/copy'

export function DenyRequestButton({
    id,
    onDenied,
}: {
    id: string
    onDenied?: () => void
}) {
    const queryClient = useQueryClient()
    const switchId = useId()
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
                <Field orientation="horizontal">
                    <Switch
                        checked={blocksSender}
                        id={switchId}
                        onCheckedChange={setBlocksSender}
                    />
                    <FieldLabel htmlFor={switchId}>
                        {t('customer.requests.denyBlock')}
                    </FieldLabel>
                </Field>
            }
            onConfirm={() => {
                deny.mutate({
                    body: { canResendRequest: !blocksSender },
                    path: { id },
                })
            }}
            title={t('customer.requests.denyTitle')}>
            <Button variant="outline">{t('customer.requests.deny')}</Button>
        </ConfirmDialog>
    )
}
