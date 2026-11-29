import type { MDXComponents } from 'mdx/types'
import type { ComponentType, ReactElement } from 'react'

import { getTranslator } from '@bishy/i18n'

import { JsonLd } from '@/components/JsonLd'
import { getEnv } from '@/env'
import { breadcrumbJsonLd, type Crumb } from '@/lib/jsonld'
import { PROSE } from '@/mdx-components'

interface Props {
    components?: MDXComponents
    Content: ComponentType<{ components?: MDXComponents }>
    crumbs: readonly Crumb[]
    notice?: string
    title: string
}

export function DocumentPage({
    components,
    Content,
    crumbs,
    notice,
    title,
}: Props): ReactElement {
    const t = getTranslator()
    return (
        <article aria-label={title} className={`py-12 ${PROSE}`}>
            {notice === undefined ? null : (
                <p
                    className="border-separator bg-overlay rounded-lg border px-4 py-3 text-sm"
                    role="note">
                    {notice}
                </p>
            )}
            <Content components={components} />
            <JsonLd
                data={breadcrumbJsonLd(getEnv(), [
                    { name: t('nav.home'), path: '/' },
                    ...crumbs,
                ])}
            />
        </article>
    )
}
