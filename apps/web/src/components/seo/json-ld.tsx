import type { ReactElement } from 'react'

import { serializeJsonLd } from '@/lib/jsonld'

export function JsonLd({ data }: { data: object }): ReactElement {
    return (
        <script
            dangerouslySetInnerHTML={{ __html: serializeJsonLd(data) }}
            type="application/ld+json"
        />
    )
}
