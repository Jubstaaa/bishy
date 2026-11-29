import { afterEach, describe, expect, it, vi } from 'vitest'

import loader from './imageLoader'

afterEach(() => {
    vi.unstubAllEnvs()
})

describe('cloudflareImageLoader', () => {
    it('returns the source untouched outside production', () => {
        vi.stubEnv('NODE_ENV', 'development')
        expect(loader({ src: '/a.png', width: 640 })).toBe('/a.png')
    })

    it('asks Cloudflare for an automatic format at the requested width', () => {
        vi.stubEnv('NODE_ENV', 'production')
        expect(loader({ src: '/a.png', width: 640 })).toBe(
            '/cdn-cgi/image/width=640,quality=75,format=auto/a.png'
        )
        expect(
            loader({
                quality: 50,
                src: 'https://cdn.example.com/b.jpg',
                width: 96,
            })
        ).toBe(
            '/cdn-cgi/image/width=96,quality=50,format=auto/https://cdn.example.com/b.jpg'
        )
    })
})
