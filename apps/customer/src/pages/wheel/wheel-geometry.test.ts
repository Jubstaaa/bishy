import { describe, expect, it } from 'vitest'

import { rotationForResult, segmentPath } from '@/pages/wheel/wheel-geometry'

describe('wheel geometry', () => {
    it('stops with the chosen segment centre under the top pointer', () => {
        const rotation = rotationForResult(0, 1, 4)

        expect(rotation % 360).toBe(360 - 1.5 * 90)
    })

    it('keeps turning forward when spun again', () => {
        const first = rotationForResult(0, 0, 6)
        const second = rotationForResult(first, 3, 6)

        expect(second).toBeGreaterThan(first)
    })

    it('draws one closed path per segment', () => {
        expect(segmentPath(0, 6)).toMatch(/^M 100 100 L .* A 96 96 .* Z$/u)
    })
})
