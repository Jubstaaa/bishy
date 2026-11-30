import type { NotificationProvider } from '@refinedev/core'

import { toast } from 'sonner'

import { notify } from '../notify'

export function createNotificationProvider(): NotificationProvider {
    return {
        close: key => {
            toast.dismiss(key)
        },
        open: notify,
    }
}
