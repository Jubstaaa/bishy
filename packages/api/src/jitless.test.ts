import { describe, expect, it } from 'vitest'
import { z } from 'zod'

describe('the api package', () => {
    it('turns off zod code generation before it builds a schema, so it never needs eval under a CSP', async () => {
        await import('./index')
        expect(z.config().jitless).toBe(true)
    })
})
