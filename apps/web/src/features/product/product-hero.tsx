import type { ReactElement, ReactNode } from 'react'

import { AuroraBackdrop } from '@/components/effects/aurora-backdrop'
import { HERO_TITLE } from '@/components/layout/surfaces'

export function HeroCopy({
    action,
    description,
    title,
    titleId,
}: {
    action: ReactNode
    description: string
    title: ReactNode
    titleId: string
}): ReactElement {
    return (
        <div className="relative z-10 flex flex-col items-center gap-8 text-center lg:items-start lg:text-left">
            <h1 className={`${HERO_TITLE} whitespace-pre-line`} id={titleId}>
                {title}
            </h1>
            <p className="max-w-xl text-lg leading-relaxed text-muted-foreground">
                {description}
            </p>
            {action}
        </div>
    )
}

export function ProductHero({
    action,
    description,
    title,
    titleId,
    visual,
}: {
    action: ReactNode
    description: string
    title: ReactNode
    titleId: string
    visual: ReactNode
}): ReactElement {
    return (
        <section
            aria-labelledby={titleId}
            className="relative isolate -mt-30 overflow-hidden pt-30 lg:-mt-40 lg:pt-40">
            <AuroraBackdrop floor />
            <div className="container mx-auto grid min-h-[calc(100svh-8rem)] items-center gap-12 px-6 pb-20 md:px-12 lg:grid-cols-[1.1fr_1fr] lg:pb-28">
                <HeroCopy
                    action={action}
                    description={description}
                    title={title}
                    titleId={titleId}
                />
                {visual}
            </div>
        </section>
    )
}
