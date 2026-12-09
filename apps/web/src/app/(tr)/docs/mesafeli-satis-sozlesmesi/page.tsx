import type { Metadata } from 'next'
import type { ReactElement } from 'react'

import { campaignLoaders } from '@bishy/content'

import { CONTRACT_PATH, CONTRACT_SLUG } from '@/features/documents/contract'
import {
    ContractNotice,
    ContractParam,
} from '@/features/documents/contract-params'
import { DocumentPage } from '@/features/documents/document-page'
import { loadDocument } from '@/features/documents/documents'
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
            locale: 'tr',
            path: CONTRACT_PATH,
            title: frontmatter.title,
        }),
        robots: { follow: false, index: false },
    }
}
