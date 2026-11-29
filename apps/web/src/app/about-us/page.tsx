import type { Metadata } from 'next'
import type { ReactElement } from 'react'

import { pageLoaders } from '@bishy/content'

import { DocumentPage } from '@/components/DocumentPage'
import { pageMetadata } from '@/lib/metadata'

export default async function AboutPage(): Promise<ReactElement> {
    const { default: Content, frontmatter } = await pageLoaders['about-us']()
    return (
        <DocumentPage
            Content={Content}
            crumbs={[{ name: frontmatter.title, path: '/about-us' }]}
            title={frontmatter.title}
        />
    )
}

export async function generateMetadata(): Promise<Metadata> {
    const { frontmatter } = await pageLoaders['about-us']()
    return pageMetadata({
        description: frontmatter.description,
        path: '/about-us',
        title: frontmatter.title,
    })
}
