import type { AccessControlProvider } from '@refinedev/core'

import type { Action, ResourceMap } from './resources'

export function createAccessControlProvider(
    resources: ResourceMap,
    permissions: () => Promise<string[]>
): AccessControlProvider {
    return {
        can: async ({ action, resource }) => {
            if (!resource) return { can: true }
            const required =
                resources[resource]?.permissions?.[action as Action]
            if (!required) return { can: false }
            return { can: (await permissions()).includes(required) }
        },
    }
}
