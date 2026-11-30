import {
    commonNotificationDeleteAllNotificationsMutation,
    commonNotificationDeleteNotificationMutation,
    commonNotificationUpdateNotificationsAsReadMutation,
} from '@bishy/api'
import { useMutation, useQueryClient } from '@tanstack/react-query'

export function useNotificationActions() {
    const queryClient = useQueryClient()
    const refresh = { onSuccess: () => queryClient.invalidateQueries() }
    const markRead = useMutation({
        ...commonNotificationUpdateNotificationsAsReadMutation(),
        ...refresh,
    })
    const remove = useMutation({
        ...commonNotificationDeleteNotificationMutation(),
        ...refresh,
    })
    const removeAll = useMutation({
        ...commonNotificationDeleteAllNotificationsMutation(),
        ...refresh,
    })
    return {
        isMarking: markRead.isPending,
        markRead: (ids: string[]) => {
            markRead.mutate({ body: ids })
        },
        remove: (id: string) => {
            remove.mutate({ path: { id } })
        },
        removeAll: () => {
            removeAll.mutate({})
        },
    }
}
