import type { ComponentType, ReactElement } from 'react'

import { getTranslator } from '@bishy/i18n'
import { Suspense } from 'react'

import { JsonLd } from '@/components/JsonLd'
import { getEnv } from '@/env'
import { breadcrumbJsonLd, type Crumb } from '@/lib/jsonld'

interface Props {
    Content: ComponentType
    crumbs: readonly Crumb[]
    title: string
}

export function DocumentPage({ Content, crumbs, title }: Props): ReactElement {
    const t = getTranslator()
    return (
        <article aria-label={title} className="py-12">
            <Suspense>
                <Content />
            </Suspense>
            <JsonLd
                data={breadcrumbJsonLd(getEnv(), [
                    { name: t('nav.home'), path: '/' },
                    ...crumbs,
                ])}
            />
        </article>
    )
}
