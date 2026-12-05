import type { ReactElement, ReactNode } from 'react'

import Image from 'next/image'

import { SpotlightCard } from '@/components/effects/spotlight-card'

export interface ShowcaseImage {
    alt: string
    height: number
    src: string
    width: number
}

export function PhotoPanel({
    alt,
    className = '',
    position = 'object-center',
    src,
}: {
    alt: string
    className?: string
    position?: 'object-center' | 'object-right'
    src: string
}): ReactElement {
    return (
        <SpotlightCard className={`min-h-80 ${className}`}>
            <Image
                alt={alt}
                className={`object-cover ${position} transition-transform duration-700 group-hover:scale-[1.03]`}
                fill
                sizes="(min-width: 1024px) 60vw, 100vw"
                src={src}
            />
            <div
                aria-hidden="true"
                className="absolute inset-0 bg-gradient-to-t from-background/70 via-transparent to-transparent"
            />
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
}: {
    children?: ReactNode
    className?: string
    description?: string
    heading?: 'h2' | 'h3'
    icon?: ReactNode
    image?: ShowcaseImage
    split?: boolean
    title: ReactNode
}): ReactElement {
    return (
        <SpotlightCard
            className={`justify-between gap-8 p-8 lg:p-10 ${split ? 'lg:flex-row lg:items-center' : ''} ${className}`}>
            <div className="relative flex flex-col gap-5">
                {icon ? (
                    <span className="flex size-14 items-center justify-center rounded-2xl border border-glow/25 bg-glow/10 text-glow">
                        {icon}
                    </span>
                ) : null}
                <Heading className="text-2xl leading-tight font-semibold tracking-tight text-balance lg:text-3xl">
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
                    <div
                        aria-hidden="true"
                        className="absolute inset-x-10 bottom-0 h-2/3 rounded-full bg-brand/25 blur-3xl"
                    />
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
        </SpotlightCard>
    )
}
