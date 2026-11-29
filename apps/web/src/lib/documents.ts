import type { DocumentModule, FrontMatter } from '@bishy/content'

import { notFound } from 'next/navigation'

export type Loaders = Readonly<Record<string, () => Promise<DocumentModule>>>

export async function listDocuments(loaders: Loaders): Promise<FrontMatter[]> {
    const modules = await Promise.all(
        Object.values(loaders).map(load => load())
    )
    return modules
        .map(module => module.frontmatter)
        .toSorted((a, b) => (b.date ?? '').localeCompare(a.date ?? ''))
}

export async function loadDocument(
    loaders: Loaders,
    slug: string
): Promise<DocumentModule> {
    const load = Object.hasOwn(loaders, slug) ? loaders[slug] : undefined
    if (!load) {
        notFound()
    }
    return load()
}

export function slugParams(loaders: Loaders): { slug: string }[] {
    return Object.keys(loaders).map(slug => ({ slug }))
}
