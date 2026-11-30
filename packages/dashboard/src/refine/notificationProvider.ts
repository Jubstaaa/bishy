import type { NotificationProvider } from '@refinedev/core'

import { toast } from '@heroui/react'

export function createNotificationProvider(): NotificationProvider {
    return {
        close: key => {
            toast.close(key)
        },
        open: ({ description, message, type }) => {
            const options = description ? { description } : {}
            if (type === 'error') toast.danger(message, options)
            else if (type === 'success') toast.success(message, options)
            else toast(message, options)
        },
    }
}
