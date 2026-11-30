import type { NotificationProvider } from '@refinedev/core'

import { toast } from '@heroui/react'

import { notify } from '../notify'

export function createNotificationProvider(): NotificationProvider {
    return {
        close: key => {
            toast.close(key)
        },
        open: notify,
    }
}
