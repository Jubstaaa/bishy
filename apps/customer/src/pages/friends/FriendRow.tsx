import {
    customerFriendDeleteFriendMutation,
    type CustomerGetFriendsViewModel,
} from '@bishy/api'
import { ConfirmDialog, notify } from '@bishy/dashboard'
import { apiErrorMessage } from '@bishy/dashboard/kit'
import { Button } from '@bishy/ui/components/button'
import { useMutation, useQueryClient } from '@tanstack/react-query'

import { t } from '@/copy'

export function FriendRow({ friend }: { friend: CustomerGetFriendsViewModel }) {
    const queryClient = useQueryClient()
    const remove = useMutation({
        ...customerFriendDeleteFriendMutation(),
        onError: (error: Error) => {
            notify({ message: apiErrorMessage(error), type: 'error' })
        },
        onSuccess: async () => {
            notify({ message: t('customer.friends.deleted'), type: 'success' })
            await queryClient.invalidateQueries()
        },
    })
    const name = `${friend.name} ${friend.surname}`
    return (
        <div className="flex items-center justify-between gap-3 rounded-2xl bg-ui-primary p-4 ring-1 ring-ui-secondary">
            <span className="truncate font-medium">{name}</span>
            <ConfirmDialog
                confirmLabel={t('customer.friends.delete')}
                description={t('customer.friends.deleteDescription')}
                onConfirm={() => {
                    remove.mutate({ path: { id: friend.id } })
                }}
                title={t('customer.friends.deleteTitle')}>
                <Button
                    aria-label={`${name} ${t('customer.friends.delete')}`}
                    type="button"
                    variant="outline">
                    {t('customer.friends.delete')}
                </Button>
            </ConfirmDialog>
        </div>
    )
}
