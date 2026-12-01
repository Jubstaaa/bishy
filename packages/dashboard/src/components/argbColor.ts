const BYTE = 256
const HEX = 16
const ALPHA_SHIFT = BYTE ** 3

export function cssColorOf(argb: number): string {
    return `#${(argb % ALPHA_SHIFT).toString(HEX).padStart(6, '0')}`
}

export function withCssColor(argb: number, css: string): number {
    const alpha = Math.floor(argb / ALPHA_SHIFT)
    return alpha * ALPHA_SHIFT + Number.parseInt(css.slice(1), HEX)
}

export const OPAQUE_BLACK = 255 * ALPHA_SHIFT
