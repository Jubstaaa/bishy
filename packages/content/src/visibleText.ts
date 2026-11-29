const BLOCK_END =
    /<\/(?:p|li|td|th|tr|div|h[1-6]|ul|ol|table|summary|details|section)>|<br\s*\/?>/g

const NAMED_ENTITIES: Record<string, string> = {
    amp: '&',
    gt: '>',
    lt: '<',
    nbsp: ' ',
    quot: '"',
}

export function visibleText(html: string): string {
    return decodeEntities(
        html.replaceAll(BLOCK_END, ' ').replaceAll(/<[^>]*>/g, '')
    )
        .replaceAll(/\s+/g, ' ')
        .trim()
}

function decodeEntities(text: string): string {
    return text.replaceAll(
        /&(?:#x([\da-f]+)|#(\d+)|([a-z]+));/gi,
        (match, hex?: string, dec?: string, name?: string) => {
            if (hex) {
                return String.fromCodePoint(Number.parseInt(hex, 16))
            }
            if (dec) {
                return String.fromCodePoint(Number.parseInt(dec, 10))
            }
            return NAMED_ENTITIES[name ?? ''] ?? match
        }
    )
}
