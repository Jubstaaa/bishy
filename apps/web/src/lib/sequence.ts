import {
    assetUrl,
    SEQUENCE_FRAMES,
    type SequenceDevice,
    sequenceKey,
} from '@/config/assets'
import imageUrl from '@/lib/imageLoader'

export const SEQUENCE_SIZE = {
    desktop: { height: 1080, width: 1920 },
    mobile: { height: 1920, width: 1080 },
} as const

const FRAME_QUALITY = 85
const CONCURRENCY = 4

export function clamp01(value: number): number {
    return Math.min(1, Math.max(0, value))
}

export function frameCount(device: SequenceDevice): number {
    return SEQUENCE_FRAMES[device]
}

export function frameIndex(progress: number, count: number): number {
    return Math.round(clamp01(progress) * (count - 1))
}

export function frameSrc(
    base: string,
    device: SequenceDevice,
    index: number
): string {
    return imageUrl({
        quality: FRAME_QUALITY,
        src: assetUrl(base, sequenceKey(device, index)),
        width: SEQUENCE_SIZE[device].width,
    })
}

export function nearestLoaded(
    target: number,
    loaded: ReadonlySet<number>
): number {
    for (let index = target; index >= 0; index -= 1) {
        if (loaded.has(index)) {
            return index
        }
    }
    return 0
}

export async function preloadFrames(
    urls: readonly string[],
    onLoaded: (index: number) => void,
    isCancelled: () => boolean
): Promise<void> {
    let next = 0
    async function worker(): Promise<void> {
        while (!isCancelled() && next < urls.length) {
            const index = next
            next += 1
            await new Promise<void>(resolve => {
                const image = new Image()
                image.onload = (): void => {
                    onLoaded(index)
                    resolve()
                }
                image.onerror = (): void => {
                    resolve()
                }
                image.src = urls[index] ?? ''
            })
        }
    }
    await Promise.all(Array.from({ length: CONCURRENCY }, worker))
}

export function scrollProgress(
    rect: Pick<DOMRect, 'height' | 'top'>,
    viewportHeight: number
): number {
    const travel = rect.height - viewportHeight
    return travel <= 0 ? 0 : clamp01(-rect.top / travel)
}
