import type { Area } from 'react-easy-crop'

const QUALITY = 0.8

export function cropImage(
    image: HTMLImageElement,
    area: Area,
    maxSide: number
): string {
    const scale = Math.min(1, maxSide / Math.max(area.width, area.height))
    const canvas = document.createElement('canvas')
    canvas.width = Math.round(area.width * scale)
    canvas.height = Math.round(area.height * scale)
    const context = canvas.getContext('2d')
    if (!context) throw new Error('Canvas 2D context is unavailable')
    context.drawImage(
        image,
        area.x,
        area.y,
        area.width,
        area.height,
        0,
        0,
        canvas.width,
        canvas.height
    )
    return canvas.toDataURL('image/webp', QUALITY)
}
