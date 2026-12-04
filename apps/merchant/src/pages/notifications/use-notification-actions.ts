import {
    commonNotificationDeleteAllNotificationsMutation,
    commonNotificationGetUnreadNotificationCountQueryKey,
    commonNotificationUpdateNotificationsAsReadMutation,
} from '@bishy/api'
import { useDelete, useInvalidate } from '@refinedev/core'
import { useMutation, useQueryClient } from '@tanstack/react-query'

export function useNotificationActions() {
    const queryClient = useQueryClient()
    const invalidate = useInvalidate()
    const refresh = async () => {
        await Promise.all([
            invalidate({ invalidates: ['list'], resource: 'notifications' }),
            queryClient.invalidateQueries({
                queryKey:
                    commonNotificationGetUnreadNotificationCountQueryKey(),
            }),
        ])
    }
    const markRead = useMutation({
        ...commonNotificationUpdateNotificationsAsReadMutation(),
        onSuccess: refresh,
    })
    const removeAll = useMutation({
        ...commonNotificationDeleteAllNotificationsMutation(),
        onSuccess: refresh,
    })
    const {
        mutate: remove,
        mutation: { isPending: isRemoving },
    } = useDelete()
    return {
        isPending: markRead.isPending || removeAll.isPending || isRemoving,
        markRead: (ids: string[]) => {
            markRead.mutate({ body: ids })
        },
        remove: (id: string) => {
            remove(
                { id, resource: 'notifications' },
                {
                    onSuccess: () => {
                        void refresh()
                    },
                }
            )
        },
        removeAll: () => {
            removeAll.mutate({})
        },
    }
}
