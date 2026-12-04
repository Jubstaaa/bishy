import type { ReactElement, ReactNode } from 'react'

import { Button } from '@bishy/ui/components/button'
import Image from 'next/image'
import Link from 'next/link'

import { DarkPanel } from '@/components/layout/dark-panel'
import { GLOW_BUTTON, HERO_TITLE } from '@/components/layout/surfaces'

export function PosHero({
    button,
    description,
    href,
    image,
    title,
}: {
    button: string
    description: string
    href: string
    image: { alt: string; height: number; src: string; width: number }
    title: ReactNode
}): ReactElement {
    return (
        <DarkPanel className="-mt-8 lg:-mt-16" labelledBy="pos-title">
            <div className="container mx-auto grid items-end gap-10 px-6 pt-16 md:px-12 lg:grid-cols-[1.1fr_1fr] lg:pt-20">
                <div className="flex flex-col items-center gap-7 pb-0 text-center lg:items-start lg:self-center lg:pb-20 lg:text-left">
                    <h1 className={HERO_TITLE} id="pos-title">
                        {title}
                    </h1>
                    <p className="max-w-xl text-base text-white/70 md:text-lg">
                        {description}
                    </p>
                    <Button asChild className={GLOW_BUTTON} size="lg">
                        <Link href={href}>
                            {button}
                            <span
                                aria-hidden
                                className="icon-[lucide--arrow-down-right] size-5"
                            />
                        </Link>
                    </Button>
                </div>
                <div className="relative mx-auto w-full max-w-md lg:max-w-lg">
                    <div
                        aria-hidden="true"
                        className="absolute inset-x-8 top-1/4 bottom-0 rounded-full bg-brand/40 blur-3xl"
                    />
                    <Image
                        alt={image.alt}
                        className="relative h-auto w-full [mask-image:linear-gradient(to_bottom,black_85%,transparent)]"
                        fetchPriority="high"
                        height={image.height}
                        priority
                        sizes="(min-width: 1024px) 32rem, 90vw"
                        src={image.src}
                        width={image.width}
                    />
                </div>
            </div>
        </DarkPanel>
    )
}
