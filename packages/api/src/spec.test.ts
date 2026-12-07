import { describe, expect, it } from 'vitest'

import * as sdk from './generated/sdk.gen'
import { zEmployeeUpdateRoleModel } from './generated/zod.gen'
import { customerCashbackGetCashbacks } from './index'

describe('generated client', () => {
    it('exposes the backend operations as SDK functions', () => {
        expect(Object.keys(sdk).length).toBeGreaterThan(300)
    })

    it('generates the public landing endpoints', () => {
        expect(typeof customerCashbackGetCashbacks).toBe('function')
    })

    it('accepts backend GUIDs without RFC version bits', () => {
        const result = zEmployeeUpdateRoleModel.shape.permissions.safeParse([
            '8b3d4e7f-6a2c-9f1e-7f99-3c8e2f8d1a5e',
        ])
        expect(result.success).toBe(true)
    })
})
