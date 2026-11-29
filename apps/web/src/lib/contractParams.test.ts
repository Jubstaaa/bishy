import { describe, expect, it } from 'vitest'

import { cleanParam, MAX_PARAM_LENGTH } from './contractParams'

describe('cleanParam', () => {
    it('trims the value', () => {
        expect(cleanParam('  Ayşe  ')).toBe('Ayşe')
    })

    it('limits the value to 200 characters', () => {
        expect(MAX_PARAM_LENGTH).toBe(200)
        expect(cleanParam('a'.repeat(500))).toHaveLength(200)
    })

    it('is empty when the parameter is absent', () => {
        expect(cleanParam(null)).toBe('')
        expect(cleanParam(undefined)).toBe('')
    })
})
