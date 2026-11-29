import type { Metadata } from 'next'
import type { ReactElement } from 'react'

import { campaignLoaders } from '@bishy/content'
import { campaignDocuments, type CampaignSlug } from '@bishy/content/slugs'

import { DocumentPage } from '@/components/DocumentPage'
import { CONTRACT_SLUG } from '@/config/contract'
import { loadDocument } from '@/lib/documents'
import { pageMetadata } from '@/lib/metadata'

interface Props {
    params: Promise<{ slug: string }>
}

export const dynamicParams = false

export default async function CampaignDocumentPage({
    params,
}: Props): Promise<ReactElement> {
    const { slug } = await params
    const { default: Content, frontmatter } = await loadDocument(
        campaignLoaders,
        slug
    )
    return (
        <DocumentPage
            Content={Content}
            crumbs={[{ name: frontmatter.title, path: `/docs/${slug}` }]}
            title={frontmatter.title}
        />
    )
}

export async function generateMetadata({ params }: Props): Promise<Metadata> {
    const { slug } = await params
    const { frontmatter } = await loadDocument(campaignLoaders, slug)
    return pageMetadata({
        description: frontmatter.description,
        path: `/docs/${slug}`,
        title: frontmatter.title,
    })
}

export function generateStaticParams(): { slug: CampaignSlug }[] {
    return campaignDocuments
        .filter(({ slug }) => slug !== CONTRACT_SLUG)
        .map(({ slug }) => ({ slug }))
}
