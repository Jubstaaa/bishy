import { afterEach, describe, expect, it, vi } from 'vitest'

import {
    clamp01,
    frameCount,
    frameIndex,
    frameSrc,
    nearestLoaded,
    preloadFrames,
    scrollProgress,
} from './sequence'

afterEach(() => {
    vi.unstubAllEnvs()
    vi.unstubAllGlobals()
})

describe('sequence math', () => {
    it('clamps progress and maps it to the first and last frame', () => {
        expect(clamp01(-1)).toBe(0)
        expect(clamp01(2)).toBe(1)
        expect(frameIndex(0, 158)).toBe(0)
        expect(frameIndex(1, 158)).toBe(157)
        expect(frameIndex(0.5, 153)).toBe(76)
    })

    it('derives progress from how far the container scrolled past the viewport top', () => {
        expect(scrollProgress({ height: 3000, top: 0 }, 1000)).toBe(0)
        expect(scrollProgress({ height: 3000, top: -1000 }, 1000)).toBe(0.5)
        expect(scrollProgress({ height: 3000, top: -5000 }, 1000)).toBe(1)
        expect(scrollProgress({ height: 500, top: -10 }, 1000)).toBe(0)
    })

    it('falls back to the closest earlier frame that has loaded', () => {
        expect(nearestLoaded(10, new Set([0, 4, 12]))).toBe(4)
        expect(nearestLoaded(3, new Set())).toBe(0)
    })

    it('knows the original frame counts', () => {
        expect(frameCount('desktop')).toBe(158)
        expect(frameCount('mobile')).toBe(153)
    })
})

describe('frame urls', () => {
    it('points at the asset host with the original file names in development', () => {
        vi.stubEnv('NODE_ENV', 'development')
        expect(frameSrc('https://assets.example.com/', 'desktop', 7)).toBe(
            'https://assets.example.com/images/sequence/desktop/tr/frame_7.jpg'
        )
    })

    it('goes through Cloudflare image delivery at the original width in production', () => {
        vi.stubEnv('NODE_ENV', 'production')
        expect(frameSrc('https://assets.example.com', 'mobile', 0)).toBe(
            '/cdn-cgi/image/width=1080,quality=85,format=auto/https://assets.example.com/images/sequence/mobile/tr/frame_0.jpg'
        )
    })
})

describe('preloadFrames', () => {
    it('loads every frame with limited concurrency and stops when cancelled', async () => {
        const requested: string[] = []
        class FakeImage {
            onerror: (() => void) | null = null
            onload: (() => void) | null = null
            set src(value: string) {
                requested.push(value)
                queueMicrotask(() => this.onload?.())
            }
        }
        vi.stubGlobal('Image', FakeImage)
        const loaded: number[] = []
        await preloadFrames(
            ['a', 'b', 'c', 'd', 'e', 'f'],
            index => loaded.push(index),
            () => false
        )
        expect(requested).toHaveLength(6)
        expect(loaded.toSorted()).toEqual([0, 1, 2, 3, 4, 5])

        requested.length = 0
        await preloadFrames(
            ['a', 'b'],
            () => undefined,
            () => true
        )
        expect(requested).toHaveLength(0)
    })
})
