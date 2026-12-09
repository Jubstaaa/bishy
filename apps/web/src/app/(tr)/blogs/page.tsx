import type { Metadata } from 'next'
import type { ReactElement } from 'react'

import { blogLoaders } from '@bishy/content'
import { getTranslator } from '@bishy/i18n/catalog'

import { listDocuments } from '@/features/documents/documents'
import { PostIndex } from '@/features/documents/post-index'
import { pageMetadata } from '@/lib/metadata'

const t = getTranslator()

export const metadata: Metadata = pageMetadata({
    description: t('blog.description'),
    locale: 'tr',
    path: '/blogs',
    title: t('blog.title'),
})

export default async function Page(): Promise<ReactElement> {
    return (
        <PostIndex
            basePath="/blogs"
            description={t('blog.description')}

            posts={await listDocuments(blogLoaders)}
            title={t('blog.title')}
        />
    )
}
