import type { CommonGetNotificationsViewModel } from '@bishy/api'

const TYPE = {
    feedback: 5,
    transaction: 1,
    transferRequest: 7,
} as const

export function notificationTarget({
    entityId,
    type,
}: Pick<CommonGetNotificationsViewModel, 'entityId' | 'type'>):
    string | undefined {
    switch (type) {
        case TYPE.feedback:
            return entityId ? `/support/feedback/${entityId}` : undefined
        case TYPE.transaction:
            return '/transactions'
        case TYPE.transferRequest:
            return entityId ? `/requests/${entityId}/approve` : undefined
        default:
            return undefined
    }
}
