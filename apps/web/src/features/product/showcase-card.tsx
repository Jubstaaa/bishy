import type { ReactElement, ReactNode } from 'react'

import Image from 'next/image'

import { SpotlightCard } from '@/components/effects/spotlight-card'

export interface ShowcaseImage {
    alt: string
    height: number
    src: string
    width: number
}

export function MockPanel({
    children,
    className = '',
}: {
    children: ReactNode
    className?: string
}): ReactElement {
    return (
        <SpotlightCard
            className={`min-h-80 items-center justify-center bg-muted/60 p-8 ${className}`}>
            {children}
        </SpotlightCard>
    )
}

export function ShowcaseCard({
    children,
    className = '',
    description,
    heading: Heading = 'h2',
    icon,
    image,
    split = false,
    title,
    visual,
}: {
    children?: ReactNode
    className?: string
    description?: string
    heading?: 'h2' | 'h3'
    icon?: ReactNode
    image?: ShowcaseImage
    split?: boolean
    title: ReactNode
    visual?: ReactNode
}): ReactElement {
    return (
        <SpotlightCard
            className={`justify-between gap-8 p-8 lg:p-10 ${split ? 'lg:flex-row lg:items-center' : ''} ${className}`}>
            <div className="relative flex flex-col gap-5">
                {icon ? (
                    <span className="flex size-12 items-center justify-center rounded-xl bg-primary/10 text-primary">
                        {icon}
                    </span>
                ) : null}
                <Heading className="text-2xl leading-tight font-medium tracking-tight text-balance">
                    {title}
                </Heading>
                {description ? (
                    <p className="max-w-xl leading-relaxed text-muted-foreground">
                        {description}
                    </p>
                ) : null}
                {children}
            </div>
            {image ? (
                <div
                    className={`relative -mx-2 -mb-10 flex justify-center lg:-mb-12 ${split ? 'lg:my-0 lg:w-2/5 lg:shrink-0' : ''}`}>
                    <Image
                        alt={image.alt}
                        className="relative max-h-80 w-auto object-contain transition-transform duration-700 group-hover:-translate-y-2 group-hover:scale-[1.03]"
                        height={image.height}
                        sizes="(min-width: 1024px) 30vw, 85vw"
                        src={image.src}
                        width={image.width}
                    />
                </div>
            ) : null}
            {visual ? (
                <div
                    className={`flex justify-center ${split ? 'lg:w-2/5 lg:shrink-0' : ''}`}>
                    {visual}
                </div>
            ) : null}
        </SpotlightCard>
    )
}
