import { describe, expect, it } from 'vitest'

import { enumOptions } from './enum-options'

describe('enumOptions', () => {
    it('pairs every member value with its label in declaration order', () => {
        const Fruit = { APPLE: 0, PEAR: 1 } as const
        expect(enumOptions(Fruit, { APPLE: 'Elma', PEAR: 'Armut' })).toEqual([
            { label: 'Elma', value: 0 },
            { label: 'Armut', value: 1 },
        ])
    })
})
