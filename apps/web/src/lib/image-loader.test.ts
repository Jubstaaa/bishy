import { afterEach, describe, expect, it, vi } from 'vitest'

import loader from './image-loader'

afterEach(() => {
    vi.unstubAllEnvs()
})

describe('cloudflareImageLoader', () => {
    it('returns the source untouched when Cloudflare image delivery is off', () => {
        vi.stubEnv('CF_IMAGE_DELIVERY', 'false')
        expect(loader({ src: '/a.png', width: 640 })).toBe('/a.png')
    })

    it('asks Cloudflare for an automatic format at the requested width', () => {
        vi.stubEnv('CF_IMAGE_DELIVERY', 'true')
        expect(loader({ src: '/a.png', width: 640 })).toBe(
            '/cdn-cgi/image/width=640,quality=75,format=auto/a.png'
        )
        expect(loader({ quality: 50, src: '/b.jpg', width: 96 })).toBe(
            '/cdn-cgi/image/width=96,quality=50,format=auto/b.jpg'
        )
    })

    it('leaves images from other origins untouched', () => {
        vi.stubEnv('CF_IMAGE_DELIVERY', 'true')
        expect(
            loader({ src: 'https://cdn.example.com/b.webp', width: 640 })
        ).toBe('https://cdn.example.com/b.webp')
    })
})
