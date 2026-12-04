import { escapeAttribute } from 'entities'
import { DomUtils, parseDocument } from 'htmlparser2'

type Element = ReturnType<typeof DomUtils.getElementsByTagName>[number]

const DATA_BLOCK_TYPES = new Set(['application/json', 'application/ld+json'])

export function withPagePolicy(
    html: string,
    policyFor: (inlineScripts: string[]) => string
): string {
    const document = parseDocument(html, {
        withEndIndices: true,
        withStartIndices: true,
    })
    const charsetEnd = DomUtils.findOne(isCharset, document.children)?.endIndex
    const scripts = DomUtils.getElementsByTagName('script', document)
    if (charsetEnd == null) {
        throw new Error('A page without <meta charset> cannot carry a CSP')
    }
    if (scripts.some(script => (script.startIndex ?? 0) < charsetEnd)) {
        throw new Error('A script runs before the CSP <meta> could apply')
    }
    if (DomUtils.existsOne(isPolicy, document.children)) {
        throw new Error('The page already carries a CSP <meta>')
    }
    const policy = policyFor(
        scripts.filter(isInline).map(script => DomUtils.textContent(script))
    )
    const at = charsetEnd + 1
    return `${html.slice(0, at)}<meta http-equiv="Content-Security-Policy" content="${escapeAttribute(policy)}"/>${html.slice(at)}`
}

function isCharset(element: Element): boolean {
    return element.name === 'meta' && 'charset' in element.attribs
}

function isInline({ attribs }: Element): boolean {
    return (
        attribs.src === undefined &&
        !DATA_BLOCK_TYPES.has(attribs.type?.trim().toLowerCase() ?? '')
    )
}

function isPolicy(element: Element): boolean {
    return (
        element.name === 'meta' &&
        element.attribs['http-equiv']?.toLowerCase() ===
            'content-security-policy'
    )
}
