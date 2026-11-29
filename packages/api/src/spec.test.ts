import { describe, expect, it } from 'vitest'

import spec from '../openapi.json' with { type: 'json' }
import { customerCashbackGetCashbacks } from './index'

const METHODS = new Set(['delete', 'get', 'patch', 'post', 'put'])

describe('openapi snapshot', () => {
    it('is the Bishy API document', () => {
        expect(spec.info.title).toBe('Bishy API')
    })

    it('declares every operation the client was generated for', () => {
        const operations = Object.values(spec.paths).flatMap(item =>
            Object.keys(item).filter(key => METHODS.has(key))
        )
        expect(operations).toHaveLength(347)
    })

    it('generates the public landing endpoints', () => {
        expect(typeof customerCashbackGetCashbacks).toBe('function')
    })
})
