import {
    customerCustomerBlockDeleteBlockedCustomerMutation,
    type CustomerGetBlocksForCustomerViewModel,
} from '@bishy/api'
import { ConfirmDialog, LinkButton, notify } from '@bishy/dashboard'
import { apiErrorMessage } from '@bishy/dashboard/kit'
import { Button } from '@bishy/ui/components/button'
import { useMutation, useQueryClient } from '@tanstack/react-query'

import { t } from '@/copy'

export function BlockRow({
    block,
}: {
    block: CustomerGetBlocksForCustomerViewModel
}) {
    const queryClient = useQueryClient()
    const unblock = useMutation({
        ...customerCustomerBlockDeleteBlockedCustomerMutation(),
        onError: (error: Error) => {
            notify({ message: apiErrorMessage(error), type: 'error' })
        },
        onSuccess: async () => {
            notify({
                message: t('customer.blocked.unblocked'),
                type: 'success',
            })
            await queryClient.invalidateQueries()
        },
    })
    const name = `${block.name} ${block.surname}`
    return (
        <div className="flex flex-wrap items-center justify-between gap-3 rounded-2xl bg-ui-primary p-4 ring-1 ring-ui-secondary">
            <div className="min-w-0">
                <p className="truncate font-medium">{name}</p>
                <p className="truncate text-sm text-tertiary">
                    {block.actions.map(action => action.name).join(', ')}
                </p>
            </div>
            <div className="flex gap-2">
                <LinkButton to={`/blocked/${block.id}`}>
                    {t('customer.blocked.detail')}
                </LinkButton>
                <ConfirmDialog
                    confirmLabel={t('customer.blocked.unblock')}
                    description={t('customer.blocked.unblockDescription')}
                    onConfirm={() => {
                        unblock.mutate({
                            path: { blockedCustomerId: block.id },
                        })
                    }}
                    title={t('customer.blocked.unblock')}>
                    <Button
                        aria-label={`${name} ${t('customer.blocked.unblock')}`}
                        type="button"
                        variant="outline">
                        {t('customer.blocked.unblock')}
                    </Button>
                </ConfirmDialog>
            </div>
        </div>
    )
}
