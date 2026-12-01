import { describe, expect, it } from 'vitest'

import { z } from './zod'

describe('form zod', () => {
    it('validates without generating code, which the page CSP forbids', () => {
        expect(z.config().jitless).toBe(true)
    })

    it('reports in Turkish', () => {
        const result = z.string().min(2).safeParse('a')
        expect(result.error?.issues[0]?.message).toMatch(/karakter/)
    })
})
