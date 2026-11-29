import type { Metadata } from 'next'
import type { ReactElement } from 'react'

import { campaignLoaders } from '@bishy/content'

import { ContractNotice, ContractParam } from '@/components/ContractParams'
import { DocumentPage } from '@/components/DocumentPage'
import { CONTRACT_PATH, CONTRACT_SLUG } from '@/config/contract'
import { loadDocument } from '@/lib/documents'
import { pageMetadata } from '@/lib/metadata'

export default async function ContractPage(): Promise<ReactElement> {
    const { default: Content, frontmatter } = await loadDocument(
        campaignLoaders,
        CONTRACT_SLUG
    )
    return (
        <DocumentPage
            components={{ Param: ContractParam }}
            Content={Content}
            crumbs={[{ name: frontmatter.title, path: CONTRACT_PATH }]}
            notice={<ContractNotice />}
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
