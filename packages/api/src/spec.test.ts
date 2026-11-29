import { describe, expect, it } from 'vitest'

import spec from '../openapi.json' with { type: 'json' }
import { getCustomerCashbacks } from './index'

const METHODS = new Set(['delete', 'get', 'patch', 'post', 'put'])

describe('openapi snapshot', () => {
    it('is the WebApi v1 document', () => {
        expect(spec.info.title).toBe('WebApi | v1')
    })

    it('declares every operation the client was generated for', () => {
        const operations = Object.values(spec.paths).flatMap(item =>
            Object.keys(item).filter(key => METHODS.has(key))
        )
        expect(operations).toHaveLength(351)
    })

    it('generates the public landing endpoints', () => {
        expect(typeof getCustomerCashbacks).toBe('function')
    })
})
