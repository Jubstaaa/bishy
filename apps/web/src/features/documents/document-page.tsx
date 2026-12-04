import type { MDXComponents } from 'mdx/types'
import type { ComponentType, ReactElement, ReactNode } from 'react'

import { getTranslator } from '@bishy/i18n'

import { JsonLd } from '@/components/seo/json-ld'
import { getEnv } from '@/env'
import { breadcrumbJsonLd, type Crumb } from '@/lib/jsonld'
import { DOCUMENT_PROSE } from '@/mdx-components'

interface Props {
    components?: MDXComponents
    Content: ComponentType<{ components?: MDXComponents }>
    crumbs: readonly Crumb[]
    notice?: ReactNode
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
        <div className="container mx-auto px-4 md:px-8">
            <article
                aria-label={title}
                className="mx-auto flex max-w-4xl flex-col gap-6 rounded-[2rem] border bg-card p-6 text-start shadow-sm md:p-12">
                {notice}
                <div className={DOCUMENT_PROSE}>
                    <Content components={components} />
                </div>
                <JsonLd
                    data={breadcrumbJsonLd(getEnv(), [
                        { name: t('nav.home'), path: '/' },
                        ...crumbs,
                    ])}
                />
            </article>
        </div>
    )
}
