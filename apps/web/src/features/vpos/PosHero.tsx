import type { ReactElement, ReactNode } from 'react'

import { buttonClassName } from '@bishy/ui/kit'
import Image from 'next/image'
import Link from 'next/link'

import { AnimatedCard } from '@/components/motion/AnimatedCard'

export const LARGE_ACTION = buttonClassName({
    className: 'h-12 rounded-xl px-20 text-xl font-bold md:h-12',
    color: 'primary',
    size: 'xl',
})

export function PosHero({
    button,
    description,
    href,
    imageAlt,
    imageSrc,
    title,
}: {
    button: string
    description: string
    href: string
    imageAlt: string
    imageSrc: string
    title: ReactNode
}): ReactElement {
    return (
        <div className="relative flex flex-col gap-0 lg:gap-14">
            <h1 className="px-0 text-center text-4xl leading-tight! font-bold lg:px-16 lg:text-start lg:text-5xl">
                {title}
            </h1>
            <AnimatedCard
                cardClassName="items-center justify-center gap-8 p-8 lg:gap-16 lg:p-16"
                className="z-10 order-2 lg:order-1 lg:z-0"
                reveal={false}>
                <div className="flex flex-col items-start justify-start gap-6">
                    <p className="relative block w-full text-justify text-xl leading-normal font-medium lg:w-1/2">
                        {description}
                    </p>
                    <Link className={LARGE_ACTION} href={href}>
                        {button}
                    </Link>
                </div>
            </AnimatedCard>
            <Image
                alt={imageAlt}
                className="relative right-0 -bottom-10 z-0 block h-auto w-auto max-w-full lg:absolute lg:bottom-0 lg:z-10 lg:h-[120%]"
                decoding="sync"
                fetchPriority="high"
                height={1920}
                priority
                sizes="(min-width: 1024px) 50vw, 90vw"
                src={imageSrc}

                width={1920}
            />
        </div>
    )
}
