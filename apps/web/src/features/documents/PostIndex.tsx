import type { FrontMatter } from '@bishy/content'
import type { ReactElement } from 'react'

import Link from 'next/link'

import { card } from '@/components/variants'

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
        <section className="py-12">
            <h1 className="mb-4 text-4xl font-bold">{title}</h1>
            <p className="text-tertiary mb-12">{description}</p>
            {posts.length === 0 && empty ? (
                <p className="text-tertiary py-12 text-center">{empty}</p>
            ) : (
                <ul className="grid grid-cols-1 gap-6 md:grid-cols-2 lg:grid-cols-3">
                    {posts.map(post => (
                        <li className={card()} key={post.slug}>
                            {post.date ? (
                                <time
                                    className="text-tertiary text-sm"
                                    dateTime={post.date}>
                                    {DATE.format(new Date(post.date))}
                                </time>
                            ) : null}
                            <h2 className="text-lg font-semibold">
                                <Link href={`${basePath}/${post.slug}`}>
                                    {post.title}
                                </Link>
                            </h2>
                            {post.description ? (
                                <p className="text-tertiary text-sm">
                                    {post.description}
                                </p>
                            ) : null}
                        </li>
                    ))}
                </ul>
            )}
        </section>
    )
}
