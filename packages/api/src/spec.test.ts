import { describe, expect, it } from 'vitest'

import * as sdk from './generated/sdk.gen'
import { customerCashbackGetCashbacks } from './index'

describe('generated client', () => {
    it('exposes the backend operations as SDK functions', () => {
        expect(Object.keys(sdk).length).toBeGreaterThan(300)
    })

    it('generates the public landing endpoints', () => {
        expect(typeof customerCashbackGetCashbacks).toBe('function')
    })
})
