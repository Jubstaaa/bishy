import {
    FRAME_RATE,
    HERO_SIZE,
    type HeroDevice,
    POSTERS,
} from '@/features/landing/heroMedia'
import heroMedia from '@/features/landing/heroMedia.json'
import imageUrl from '@/lib/imageLoader'

const POSTER_QUALITY = 85

export function clamp01(value: number): number {
    return Math.min(1, Math.max(0, value))
}

export function frameIndex(progress: number, count: number): number {
    return Math.round(clamp01(progress) * (count - 1))
}

export function frameTime(index: number): number {
    return (index + 0.5) / FRAME_RATE
}

export function posterSrc(device: HeroDevice): string {
    return imageUrl({
        quality: POSTER_QUALITY,
        src: POSTERS[device],
        width: HERO_SIZE[device].width,
    })
}

export function scrollProgress(
    rect: Pick<DOMRect, 'height' | 'top'>,
    viewportHeight: number
): number {
    const travel = rect.height - viewportHeight
    return travel <= 0 ? 0 : clamp01(-rect.top / travel)
}

export function videoSrc(device: HeroDevice): string {
    return `/media/${heroMedia[device].file}`
}
