import type { Metadata } from 'next'
import type { ReactElement } from 'react'

import { legalLoaders } from '@bishy/content'
import { legalDocuments, type LegalSlug } from '@bishy/content/slugs'
import { notFound } from 'next/navigation'

import { JsonLd } from '@/components/JsonLd'
import { getEnv } from '@/env'
import { breadcrumbJsonLd } from '@/lib/jsonld'
import { pageMetadata } from '@/lib/metadata'

interface Props {
    params: Promise<{ slug: string }>
}

export const dynamicParams = false

export async function generateMetadata({ params }: Props): Promise<Metadata> {
    const document = findDocument((await params).slug)
    return document
        ? pageMetadata({ path: `/${document.slug}`, title: document.title })
        : {}
}

export function generateStaticParams(): { slug: LegalSlug }[] {
    return legalDocuments.map(({ slug }) => ({ slug }))
}

export default async function LegalPage({
    params,
}: Props): Promise<ReactElement> {
    const document = findDocument((await params).slug)
    if (!document) {
        notFound()
    }
    const { default: Content } = await legalLoaders[document.slug]()
    return (
        <article>
            <Content />
            <JsonLd
                data={breadcrumbJsonLd(getEnv(), [
                    { name: 'Ana sayfa', path: '/' },
                    { name: document.title, path: `/${document.slug}` },
                ])}
            />
        </article>
    )
}

function findDocument(
    slug: string
): (typeof legalDocuments)[number] | undefined {
    return legalDocuments.find(document => document.slug === slug)
}
