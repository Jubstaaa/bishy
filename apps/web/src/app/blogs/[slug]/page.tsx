import type { Metadata } from 'next'
import type { ReactElement } from 'react'

import { blogLoaders } from '@bishy/content'

import { slugParams } from '@/lib/documents'
import { postMetadata, renderPost } from '@/lib/postRoute'

interface Props {
    params: Promise<{ slug: string }>
}

export const dynamicParams = false

export async function generateMetadata({ params }: Props): Promise<Metadata> {
    return postMetadata(blogLoaders, '/blogs', (await params).slug)
}

export function generateStaticParams(): { slug: string }[] {
    return slugParams(blogLoaders)
}

export default async function Post({ params }: Props): Promise<ReactElement> {
    return renderPost(
        blogLoaders,
        { base: '/blogs', title: 'blog.title' },
        (await params).slug
    )
}
