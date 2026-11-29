import type { FrontMatter } from '@bishy/content'
import type { ComponentType, ReactElement } from 'react'

import { getTranslator } from '@bishy/i18n'

import { JsonLd } from '@/components/JsonLd'
import { LOGO_PATH } from '@/config/site'
import { getEnv } from '@/env'
import { articleJsonLd, breadcrumbJsonLd } from '@/lib/jsonld'
import { PROSE } from '@/mdx-components'

interface Props {
    Content: ComponentType
    frontmatter: FrontMatter
    index: { name: string; path: string }
}

export function PostPage({ Content, frontmatter, index }: Props): ReactElement {
    const env = getEnv()
    const t = getTranslator()
    const path = `${index.path}/${frontmatter.slug}`
    return (
        <article className={`py-12 ${PROSE}`}>
            <h1 className="mb-6 text-3xl font-bold">{frontmatter.title}</h1>
            <Content />
            <JsonLd
                data={breadcrumbJsonLd(env, [
                    { name: t('nav.home'), path: '/' },
                    index,
                    { name: frontmatter.title, path },
                ])}
            />
            {frontmatter.date ? (
                <JsonLd
                    data={articleJsonLd(env, {
                        description:
                            frontmatter.description ?? frontmatter.title,
                        image: `${env.SITE_URL}${LOGO_PATH}`,
                        path,
                        published: frontmatter.date,
                        title: frontmatter.title,
                    })}
                />
            ) : null}
        </article>
    )
}
