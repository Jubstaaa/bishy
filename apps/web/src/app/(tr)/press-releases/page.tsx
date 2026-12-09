import type { Metadata } from 'next'
import type { ReactElement } from 'react'

import { pressLoaders } from '@bishy/content'
import { getTranslator } from '@bishy/i18n/catalog'

import { listDocuments } from '@/features/documents/documents'
import { PostIndex } from '@/features/documents/post-index'
import { pageMetadata } from '@/lib/metadata'

const t = getTranslator()

export const metadata: Metadata = pageMetadata({
    description: t('press.description'),
    locale: 'tr',
    path: '/press-releases',
    title: t('press.title'),
})

export default async function Page(): Promise<ReactElement> {
    return (
        <PostIndex
            basePath="/press-releases"
            description={t('press.description')}
            empty={t('press.empty')}
            posts={await listDocuments(pressLoaders)}
            title={t('press.title')}
        />
    )
}
