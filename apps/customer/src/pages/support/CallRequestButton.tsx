import { customerCallRequestCreateCallRequestMutation } from '@bishy/api'
import { ConfirmDialog, notify } from '@bishy/dashboard'
import { apiErrorMessage } from '@bishy/dashboard/kit'
import { Button } from '@bishy/ui/kit'
import { useMutation } from '@tanstack/react-query'

import { t } from '@/copy'

export function CallRequestButton() {
    const request = useMutation({
        ...customerCallRequestCreateCallRequestMutation(),
        onError: error => {
            notify({ message: apiErrorMessage(error), type: 'error' })
        },
        onSuccess: () => {
            notify({
                message: t('customer.callRequest.success'),
                type: 'success',
            })
        },
    })
    return (
        <ConfirmDialog
            confirmLabel={t('customer.callRequest.button')}
            description={t('customer.callRequest.confirmDescription')}
            onConfirm={() => {
                request.mutate({})
            }}
            title={t('customer.callRequest.confirmTitle')}>
            <Button color="secondary" isDisabled={request.isPending}>
                {t('customer.callRequest.button')}
            </Button>
        </ConfirmDialog>
    )
}
