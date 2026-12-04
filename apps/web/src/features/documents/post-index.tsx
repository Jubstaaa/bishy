import type { FrontMatter } from '@bishy/content'
import type { ReactElement } from 'react'

import Link from 'next/link'

import { PageHeader } from '@/components/layout/page-header'
import { SURFACE_CARD } from '@/components/layout/surfaces'

interface Props {
    basePath: string
    description: string
    empty?: string
    posts: readonly FrontMatter[]
    title: string
}

const DATE = new Intl.DateTimeFormat('tr-TR', {
    day: '2-digit',
    month: 'long',
    timeZone: 'UTC',
    year: 'numeric',
})

export function PostIndex({
    basePath,
    description,
    empty,
    posts,
    title,
}: Props): ReactElement {
    return (
        <section className="flex flex-col gap-12">
            <PageHeader description={description} title={title} />
            <div className="container mx-auto px-4 md:px-8">
                {posts.length === 0 && empty ? (
                    <p className="py-12 text-center text-muted-foreground">
                        {empty}
                    </p>
                ) : (
                    <ul className="grid grid-cols-1 gap-5 md:grid-cols-2 lg:grid-cols-3">
                        {posts.map(post => (
                            <li
                                className={`${SURFACE_CARD} gap-3 p-7`}
                                key={post.slug}>
                                {post.date ? (
                                    <time
                                        className="text-sm text-muted-foreground"
                                        dateTime={post.date}>
                                        {DATE.format(new Date(post.date))}
                                    </time>
                                ) : null}
                                <h2 className="text-xl font-semibold tracking-tight">
                                    <Link
                                        className="after:absolute after:inset-0"
                                        href={`${basePath}/${post.slug}`}>
                                        {post.title}
                                    </Link>
                                </h2>
                                {post.description ? (
                                    <p className="leading-relaxed text-muted-foreground">
                                        {post.description}
                                    </p>
                                ) : null}
                                <span
                                    aria-hidden
                                    className="mt-auto icon-[lucide--arrow-up-right] size-5 text-primary transition-transform group-hover:translate-x-0.5 group-hover:-translate-y-0.5"
                                />
                            </li>
                        ))}
                    </ul>
                )}
            </div>
        </section>
    )
}
