import type { ReactElement, ReactNode } from 'react'

import { SoftCard } from '@/components/pos/SoftCard'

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
            cardClassName="pb-[300px]"
            className="h-auto lg:h-[300px]"
            image={{
                alt: imageAlt,
                className: 'lg:right-20 lg:w-1/4',
                src: '/images/vpos-3.webp',
            }}>
            <div className="flex h-full w-full flex-col justify-between gap-4 lg:w-3/5">
                <h2 className="text-[30px] leading-tight font-semibold tracking-tight">
                    {title}
                </h2>
                <p className="relative block text-start text-base leading-relaxed">
                    {description}
                </p>
                <p className="font-bold tracking-wide">{subTitle}</p>
            </div>
        </SoftCard>
    )
}
