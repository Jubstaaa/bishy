import { afterAll, beforeAll, describe, expect, it } from 'vitest'
import { z } from 'zod'

import { configureZod } from './zod-locale'

describe('configureZod', () => {
    beforeAll(configureZod)
    afterAll(() => {
        z.config(z.locales.en())
    })

    it('says the field is required when nothing was entered', () => {
        const result = z.object({ name: z.string() }).safeParse({})

        expect(result.error?.issues[0]?.message).toBe('Bu alan zorunlu.')
    })

    it('keeps the Turkish locale message for other errors', () => {
        const result = z.number().safeParse('abc')

        expect(result.error?.issues[0]?.message).toMatch(/^Geçersiz değer/u)
    })
})
