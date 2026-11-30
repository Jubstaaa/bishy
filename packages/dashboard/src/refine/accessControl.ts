import type { AccessControlProvider } from '@refinedev/core'

import type { Action, ResourceMap } from './resources'

export function createAccessControlProvider(
    resources: ResourceMap,
    getPermissions: () => Promise<unknown>
): AccessControlProvider {
    return {
        can: async ({ action, resource }) => {
            if (!resource) return { can: true }
            const required =
                resources[resource]?.permissions?.[action as Action]
            if (required === true) return { can: true }
            if (!required) return { can: false }
            const granted = await getPermissions()
            return { can: Array.isArray(granted) && granted.includes(required) }
        },
    }
}
