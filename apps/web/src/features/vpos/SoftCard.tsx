import type { ReactElement, ReactNode } from 'react'

import Image from 'next/image'

import { AnimatedCard } from '@/components/motion/AnimatedCard'

const SIDE_IMAGE =
    'absolute right-1/2 bottom-0 h-[300px] w-1/2 translate-x-1/2 object-cover object-top p-0 pt-5 pb-0 lg:top-0 lg:h-auto lg:translate-x-0 lg:p-12 lg:pt-0'

export function SoftCard({
    cardClassName,
    children,
    className,
    image,
}: {
    cardClassName: string
    children: ReactNode
    className: string
    image?: { alt: string; className: string; src: string }
}): ReactElement {
    return (
        <AnimatedCard
            cardClassName={`items-center justify-center gap-8 bg-[#F3F6F8] p-8 dark:bg-surface lg:gap-16 lg:p-12 ${cardClassName}`}
            className={className}>
            <div className="flex h-full flex-col items-start justify-start gap-2 lg:flex-row">
                {children}
                {image ? (
                    <Image
                        alt={image.alt}
                        className={`${SIDE_IMAGE} ${image.className}`}
                        height={1920}
                        sizes="(min-width: 1024px) 30vw, 50vw"
                        src={image.src}
                        width={1920}
                    />
                ) : null}
            </div>
        </AnimatedCard>
    )
}
