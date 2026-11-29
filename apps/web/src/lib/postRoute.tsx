import type { Metadata } from 'next'
import type { ReactElement } from 'react'

import { getTranslator } from '@bishy/i18n'

import type { Loaders } from '@/lib/documents'

import { PostPage } from '@/components/PostPage'
import { loadDocument } from '@/lib/documents'
import { pageMetadata } from '@/lib/metadata'

export async function postMetadata(
    loaders: Loaders,
    base: string,
    slug: string
): Promise<Metadata> {
    const { frontmatter } = await loadDocument(loaders, slug)
    return pageMetadata({
        description: frontmatter.description,
        path: `${base}/${slug}`,
        title: frontmatter.title,
    })
}

export async function renderPost(
    loaders: Loaders,
    index: {
        base: string
        title: 'blog.title' | 'press.title' | 'projects.title'
    },
    slug: string
): Promise<ReactElement> {
    const { default: Content, frontmatter } = await loadDocument(loaders, slug)
    return (
        <PostPage
            Content={Content}
            frontmatter={frontmatter}
            index={{ name: getTranslator()(index.title), path: index.base }}
        />
    )
}
