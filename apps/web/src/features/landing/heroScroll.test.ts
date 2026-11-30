import { afterEach, describe, expect, it, vi } from 'vitest'

import {
    clamp01,
    frameIndex,
    frameTime,
    posterSrc,
    scrollProgress,
    videoSrc,
} from './heroScroll'

afterEach(() => {
    vi.unstubAllEnvs()
})

describe('scroll scrubbing math', () => {
    it('clamps progress and maps it to the first and last frame', () => {
        expect(clamp01(-1)).toBe(0)
        expect(clamp01(2)).toBe(1)
        expect(frameIndex(0, 158)).toBe(0)
        expect(frameIndex(1, 158)).toBe(157)
        expect(frameIndex(0.5, 153)).toBe(76)
    })

    it('seeks to the middle of a frame so rounding never lands on the previous one', () => {
        expect(frameTime(0)).toBeCloseTo(1 / 60)
        expect(frameTime(30)).toBeCloseTo(30.5 / 30)
    })

    it('derives progress from how far the container scrolled past the viewport top', () => {
        expect(scrollProgress({ height: 3000, top: 0 }, 1000)).toBe(0)
        expect(scrollProgress({ height: 3000, top: -1000 }, 1000)).toBe(0.5)
        expect(scrollProgress({ height: 3000, top: -5000 }, 1000)).toBe(1)
        expect(scrollProgress({ height: 500, top: -10 }, 1000)).toBe(0)
    })
})

describe('hero media urls', () => {
    it('serves the original first frame with delivery off and a Cloudflare derivative with delivery on', () => {
        vi.stubEnv('CF_IMAGE_DELIVERY', 'false')
        expect(posterSrc('desktop')).toBe(
            '/images/sequence/desktop/tr/frame_0.jpg'
        )
        vi.stubEnv('CF_IMAGE_DELIVERY', 'true')
        expect(posterSrc('mobile')).toBe(
            '/cdn-cgi/image/width=1080,quality=85,format=auto/images/sequence/mobile/tr/frame_0.jpg'
        )
    })

    it('points at the content-hashed videos', () => {
        expect(videoSrc('desktop')).toMatch(
            /^\/media\/hero-desktop\.[0-9a-f]{12}\.mp4$/
        )
        expect(videoSrc('mobile')).toMatch(
            /^\/media\/hero-mobile\.[0-9a-f]{12}\.mp4$/
        )
    })
})
