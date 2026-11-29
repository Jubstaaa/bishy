export const DEVICES = ['desktop', 'mobile'] as const

export type HeroDevice = (typeof DEVICES)[number]

export const FRAME_RATE = 30
export const MEDIA_DIRECTORY = 'media'
export const HERO_FRAMES_MANIFEST = 'hero.frames.json'
export const HERO_MEDIA_MANIFEST = 'src/config/hero-media.json'

export const DESKTOP_QUERY = '(min-width: 1024px)'
export const MOBILE_QUERY = '(max-width: 1023.98px)'

export const HERO_FRAME_COUNT: Record<HeroDevice, number> = {
    desktop: 158,
    mobile: 153,
}

export const HERO_SIZE: Record<HeroDevice, { height: number; width: number }> =
    {
        desktop: { height: 1080, width: 1920 },
        mobile: { height: 1920, width: 1080 },
    }

export const POSTERS: Record<HeroDevice, string> = {
    desktop: '/images/sequence/desktop/tr/frame_0.jpg',
    mobile: '/images/sequence/mobile/tr/frame_0.jpg',
}
