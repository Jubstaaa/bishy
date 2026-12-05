import type { ReactElement } from 'react'

import { SECTION_TITLE } from '@/components/layout/surfaces'
import { ShowcaseCard } from '@/features/product/showcase-card'

export interface IconFeature {
    description: string
    icon: string
    title: string
}

const COLUMNS = { 3: 'md:grid-cols-3', 4: 'sm:grid-cols-2 lg:grid-cols-4' }

export function IconFeatureGrid({
    heading,
    id,
    items,
}: {
    heading: string
    id: string
    items: readonly IconFeature[]
}): ReactElement {
    return (
        <section
            aria-labelledby={id}
            className="container mx-auto px-4 md:px-8">
            <h2 className={`${SECTION_TITLE} mb-12 text-center`} id={id}>
                {heading}
            </h2>
            <ul
                className={`grid grid-cols-1 gap-5 ${COLUMNS[items.length % 3 === 0 ? 3 : 4]}`}>
                {items.map(item => (
                    <li className="flex" key={item.title}>
                        <ShowcaseCard
                            className="w-full"
                            description={item.description}
                            heading="h3"
                            icon={
                                <span
                                    aria-hidden
                                    className={`${item.icon} size-7`}
                                />
                            }
                            title={item.title}
                        />
                    </li>
                ))}
            </ul>
        </section>
    )
}
