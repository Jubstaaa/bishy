import { describe, expect, it } from 'vitest'

import { createAccessControlProvider } from './access-control'
import { defineResources } from './resources'

const resources = defineResources({
    open: { permissions: { list: true } },
    reports: { permissions: { list: 'DisplayReports' } },
    unmapped: {},
})

function can(granted: unknown, resource: string, action = 'list') {
    return createAccessControlProvider(
        () => Promise.resolve(resources),
        () => Promise.resolve(granted)
    ).can({ action, resource })
}

describe('access control', () => {
    it('allows a resource that is open to every signed in user', async () => {
        expect(await can([], 'open')).toEqual({ can: true })
    })

    it('requires the permission key of the action', async () => {
        expect(await can(['DisplayReports'], 'reports')).toEqual({ can: true })
        expect(await can([], 'reports')).toEqual({ can: false })
    })

    it('denies actions and resources the map does not name', async () => {
        expect(await can(['DisplayReports'], 'unmapped')).toEqual({
            can: false,
        })
        expect(await can(['DisplayReports'], 'open', 'create')).toEqual({
            can: false,
        })
        expect(await can(['DisplayReports'], 'missing')).toEqual({ can: false })
    })

    it('denies when the permissions are not a list', async () => {
        expect(await can(undefined, 'reports')).toEqual({ can: false })
    })
})
