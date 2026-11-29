import type { ComponentType, ReactElement } from 'react'

import { getTranslator } from '@bishy/i18n'
import { Suspense } from 'react'

import { JsonLd } from '@/components/JsonLd'
import { getEnv } from '@/env'
import { breadcrumbJsonLd, type Crumb } from '@/lib/jsonld'
import { PROSE } from '@/mdx-components'

interface Props {
    Content: ComponentType
    crumbs: readonly Crumb[]
    suspense?: boolean
    title: string
}

export function DocumentPage({
    Content,
    crumbs,
    suspense = false,
    title,
}: Props): ReactElement {
    const t = getTranslator()
    return (
        <article aria-label={title} className={`py-12 ${PROSE}`}>
            {suspense ? (
                <Suspense>
                    <Content />
                </Suspense>
            ) : (
                <Content />
            )}
            <JsonLd
                data={breadcrumbJsonLd(getEnv(), [
                    { name: t('nav.home'), path: '/' },
                    ...crumbs,
                ])}
            />
        </article>
    )
}
