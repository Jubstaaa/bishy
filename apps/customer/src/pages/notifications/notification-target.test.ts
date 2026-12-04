import { describe, expect, it } from 'vitest'

import { notificationTarget } from '@/pages/notifications/notification-target'

describe('notificationTarget', () => {
    it.each([
        [{ entityId: 'f1', type: 5 }, '/support/feedback/f1'],
        [{ entityId: null, type: 5 }, undefined],
        [{ entityId: 't1', type: 1 }, '/transactions'],
        [{ entityId: 'r1', type: 7 }, '/requests/r1/approve'],
        [{ entityId: null, type: 7 }, undefined],
        [{ entityId: 'w1', type: 8 }, undefined],
        [{ entityId: 'a1', type: 2 }, undefined],
        [{ entityId: null, type: 0 }, undefined],
    ] as const)('maps %j to %s', (notification, target) => {
        expect(notificationTarget(notification)).toBe(target)
    })
})
