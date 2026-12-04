import type { MDXComponents } from 'mdx/types'
import type { ComponentType, ReactElement, ReactNode } from 'react'

import { getTranslator } from '@bishy/i18n'

import { JsonLd } from '@/components/seo/JsonLd'
import { getEnv } from '@/env'
import { breadcrumbJsonLd, type Crumb } from '@/lib/jsonld'
import { DOCUMENT_PROSE } from '@/mdx-components'

interface Props {
    components?: MDXComponents
    Content: ComponentType<{ components?: MDXComponents }>
    crumbs: readonly Crumb[]
    notice?: ReactNode
    plain?: boolean
    title: string
}

export function DocumentPage({
    components,
    Content,
    crumbs,
    notice,
    plain = false,
    title,
}: Props): ReactElement {
    const t = getTranslator()
    return (
        <article
            aria-label={title}
            className={
                plain
                    ? 'container mx-auto flex flex-col gap-5 px-4 lg:px-0'
                    : 'bg-ui-secondary container mx-auto min-h-screen p-4 text-start'
            }>
            {notice}
            <div className={plain ? 'contents' : DOCUMENT_PROSE}>
                <Content components={components} />
            </div>
            <JsonLd
                data={breadcrumbJsonLd(getEnv(), [
                    { name: t('nav.home'), path: '/' },
                    ...crumbs,
                ])}
            />
        </article>
    )
}
