import { type HeaderOptions, type HeaderRule, headerRules } from './headers'
import { type Redirect, redirects } from './redirects'

const PERMANENT = 301

export function edgeFiles(options: HeaderOptions): {
    headers: string
    redirects: string
} {
    return {
        headers: renderHeaders(headerRules(options)),
        redirects: renderRedirects(redirects),
    }
}

function renderHeaders(rules: readonly HeaderRule[]): string {
    return rules
        .map(({ headers, source }) =>
            [
                source,
                ...headers.map(({ key, value }) => `  ${key}: ${value}`),
            ].join('\n')
        )
        .join('\n\n')
        .concat('\n')
}

function renderRedirects(list: readonly Redirect[]): string {
    return list
        .map(
            ({ destination, source }) =>
                `${source} ${destination} ${String(PERMANENT)}`
        )
        .join('\n')
        .concat('\n')
}
