import type { Metadata } from 'next'
import type { ReactElement } from 'react'

import { projectLoaders } from '@bishy/content'
import { getTranslator } from '@bishy/i18n/catalog'

import { listDocuments } from '@/features/documents/documents'
import { PostIndex } from '@/features/documents/post-index'
import { pageMetadata } from '@/lib/metadata'

const t = getTranslator()

export const metadata: Metadata = pageMetadata({
    description: t('projects.description'),
    locale: 'tr',
    path: '/social-responsibility-projects',
    title: t('projects.title'),
})

export default async function Page(): Promise<ReactElement> {
    return (
        <PostIndex
            basePath="/social-responsibility-projects"
            description={t('projects.description')}

            posts={await listDocuments(projectLoaders)}
            title={t('projects.title')}
        />
    )
}
