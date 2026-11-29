import { describe, expect, it } from 'vitest'

import { cleanParam, hasQuery, MAX_PARAM_LENGTH } from './contractParams'

describe('cleanParam', () => {
    it('trims the value', () => {
        expect(cleanParam('  Ayşe  ')).toBe('Ayşe')
    })

    it('limits the value to 200 characters', () => {
        expect(MAX_PARAM_LENGTH).toBe(200)
        expect(cleanParam('a'.repeat(500))).toHaveLength(200)
    })

    it('uses the first value of a repeated parameter', () => {
        expect(cleanParam([' bir ', 'iki'])).toBe('bir')
    })

    it('is empty when the parameter is absent', () => {
        expect(cleanParam(undefined)).toBe('')
        expect(cleanParam([])).toBe('')
    })
})

describe('hasQuery', () => {
    it('is true when any parameter is present', () => {
        expect(hasQuery({ first_name: 'Ayşe' })).toBe(true)
        expect(hasQuery({ other: undefined })).toBe(true)
    })

    it('is false without parameters', () => {
        expect(hasQuery({})).toBe(false)
    })
})
