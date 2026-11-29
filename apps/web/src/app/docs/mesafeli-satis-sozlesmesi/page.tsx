import type { Metadata } from 'next'
import type { ReactElement } from 'react'

import { campaignLoaders } from '@bishy/content'
import { getTranslator } from '@bishy/i18n'

import { contractComponents } from '@/components/ContractParams'
import { DocumentPage } from '@/components/DocumentPage'
import { CONTRACT_PATH, CONTRACT_SLUG } from '@/config/contract'
import { hasQuery } from '@/lib/contractParams'
import { loadDocument } from '@/lib/documents'
import { pageMetadata } from '@/lib/metadata'

interface Props {
    searchParams: Promise<Record<string, string | string[] | undefined>>
}

export const dynamic = 'force-dynamic'

export default async function ContractPage({
    searchParams,
}: Props): Promise<ReactElement> {
    const query = await searchParams
    const { default: Content, frontmatter } = await loadDocument(
        campaignLoaders,
        CONTRACT_SLUG
    )
    return (
        <DocumentPage
            components={contractComponents(query)}
            Content={Content}
            crumbs={[{ name: frontmatter.title, path: CONTRACT_PATH }]}
            notice={
                hasQuery(query) ? getTranslator()('contract.notice') : undefined
            }
            title={frontmatter.title}
        />
    )
}

export async function generateMetadata(): Promise<Metadata> {
    const { frontmatter } = await loadDocument(campaignLoaders, CONTRACT_SLUG)
    return {
        ...pageMetadata({
            description: frontmatter.description,
            path: CONTRACT_PATH,
            title: frontmatter.title,
        }),
        robots: { follow: false, index: false },
    }
}
