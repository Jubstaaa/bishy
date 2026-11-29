import type { MDXComponents } from 'mdx/types'
import type { ComponentType, ReactElement, ReactNode } from 'react'

import { getTranslator } from '@bishy/i18n'

import { JsonLd } from '@/components/JsonLd'
import { getEnv } from '@/env'
import { breadcrumbJsonLd, type Crumb } from '@/lib/jsonld'
import { PROSE } from '@/mdx-components'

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
        <article aria-label={title} className={`py-12 ${PROSE}`}>
            {notice}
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
