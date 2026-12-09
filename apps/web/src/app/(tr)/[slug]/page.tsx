import type { Metadata } from 'next'
import type { ReactElement } from 'react'

import { legalLoaders } from '@bishy/content'
import { legalDocuments, type LegalSlug } from '@bishy/content/slugs'

import { DocumentPage } from '@/features/documents/document-page'
import { loadDocument } from '@/features/documents/documents'
import { pageMetadata } from '@/lib/metadata'

interface Props {
    params: Promise<{ slug: string }>
}

export const dynamicParams = false

export async function generateMetadata({ params }: Props): Promise<Metadata> {
    const { slug } = await params
    const { frontmatter } = await loadDocument(legalLoaders, slug)
    return pageMetadata({
        description: frontmatter.description,
        locale: 'tr',
        path: `/${slug}`,
        title: frontmatter.title,
    })
}

export function generateStaticParams(): { slug: LegalSlug }[] {
    return legalDocuments.map(({ slug }) => ({ slug }))
}

export default async function LegalPage({
    params,
}: Props): Promise<ReactElement> {
    const { slug } = await params
    const { default: Content, frontmatter } = await loadDocument(
        legalLoaders,
        slug
    )
    return (
        <DocumentPage
            Content={Content}
            crumbs={[{ name: frontmatter.title, path: `/${slug}` }]}
            title={frontmatter.title}
        />
    )
}
