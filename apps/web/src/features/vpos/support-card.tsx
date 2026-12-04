import type { ReactElement, ReactNode } from 'react'

import { SoftCard } from '@/features/vpos/soft-card'

export function SupportCard({
    description,
    imageAlt,
    subTitle,
    title,
}: {
    description: string
    imageAlt: string
    subTitle: ReactNode
    title: ReactNode
}): ReactElement {
    return (
        <SoftCard
            className="lg:col-span-5"
            image={{
                alt: imageAlt,
                height: 1529,
                src: '/images/vpos-3.webp',
                width: 894,
            }}>
            <h2 className="text-3xl leading-tight font-semibold tracking-tight">
                {title}
            </h2>
            <p className="max-w-2xl leading-relaxed text-muted-foreground">
                {description}
            </p>
            <p className="font-semibold tracking-wide">{subTitle}</p>
        </SoftCard>
    )
}
