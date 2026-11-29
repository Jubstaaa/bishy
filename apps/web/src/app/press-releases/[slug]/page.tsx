import type { Metadata } from 'next'
import type { ReactElement } from 'react'

import { pressLoaders } from '@bishy/content'

import { slugParams } from '@/lib/documents'
import { postMetadata, renderPost } from '@/lib/postRoute'

interface Props {
    params: Promise<{ slug: string }>
}

export const dynamicParams = false

export async function generateMetadata({ params }: Props): Promise<Metadata> {
    return postMetadata(pressLoaders, '/press-releases', (await params).slug)
}

export function generateStaticParams(): { slug: string }[] {
    return slugParams(pressLoaders)
}

export default async function Post({ params }: Props): Promise<ReactElement> {
    return renderPost(
        pressLoaders,
        { base: '/press-releases', title: 'press.title' },
        (await params).slug
    )
}
