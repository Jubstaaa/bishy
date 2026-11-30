import { renderHeaders } from '@bishy/app-config/headers'

import { type HeaderOptions, headerRules } from './headers'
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

function renderRedirects(list: readonly Redirect[]): string {
    return list
        .map(
            ({ destination, source }) =>
                `${source} ${destination} ${String(PERMANENT)}`
        )
        .join('\n')
        .concat('\n')
}
