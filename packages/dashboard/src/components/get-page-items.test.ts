import { describe, expect, it } from 'vitest'

import { getPageItems } from './get-page-items'

describe('getPageItems', () => {
    it('lists every page when they fit', () => {
        expect(getPageItems(2, 5)).toEqual([1, 2, 3, 4, 5])
    })

    it('collapses the end of a long list', () => {
        expect(getPageItems(2, 20)).toEqual([1, 2, 3, 4, 5, 'end-ellipsis', 20])
    })

    it('collapses the start of a long list', () => {
        expect(getPageItems(19, 20)).toEqual([
            1,
            'start-ellipsis',
            16,
            17,
            18,
            19,
            20,
        ])
    })

    it('collapses both sides around a middle page', () => {
        expect(getPageItems(10, 20)).toEqual([
            1,
            'start-ellipsis',
            9,
            10,
            11,
            'end-ellipsis',
            20,
        ])
    })
})
