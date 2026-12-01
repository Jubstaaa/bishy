import { DomUtils, parseDocument } from 'htmlparser2'

export interface ExportedPage {
    inlineScripts: string[]
    route: string
}

const DATA_BLOCK_TYPES = new Set(['application/json', 'application/ld+json'])

export function exportedPage(file: string, html: string): ExportedPage {
    return { inlineScripts: inlineScripts(html), route: routeOf(file) }
}

function inlineScripts(html: string): string[] {
    return DomUtils.getElementsByTagName('script', parseDocument(html))
        .filter(
            ({ attribs }) =>
                attribs.src === undefined &&
                !DATA_BLOCK_TYPES.has(attribs.type?.trim().toLowerCase() ?? '')
        )
        .map(script => DomUtils.textContent(script))
}

function routeOf(file: string): string {
    const route = `/${file.replace(/\.html$/, '')}`.replace(/\/index$/, '')
    return route === '' ? '/' : route
}
