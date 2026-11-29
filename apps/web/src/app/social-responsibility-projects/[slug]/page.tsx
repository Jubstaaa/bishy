import type { Metadata } from 'next'
import type { ReactElement } from 'react'

import { projectLoaders } from '@bishy/content'

import { slugParams } from '@/lib/documents'
import { postMetadata, renderPost } from '@/lib/postRoute'

interface Props {
    params: Promise<{ slug: string }>
}

export const dynamicParams = false

export async function generateMetadata({ params }: Props): Promise<Metadata> {
    return postMetadata(
        projectLoaders,
        '/social-responsibility-projects',
        (await params).slug
    )
}

export function generateStaticParams(): { slug: string }[] {
    return slugParams(projectLoaders)
}

export default async function Post({ params }: Props): Promise<ReactElement> {
    return renderPost(
        projectLoaders,
        { base: '/social-responsibility-projects', title: 'projects.title' },
        (await params).slug
    )
}
