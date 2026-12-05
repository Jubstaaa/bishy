import type { ReactElement } from 'react'

import Image from 'next/image'

export interface HeroImage {
    alt: string
    height: number
    src: string
    width: number
}

export function HeroVisual({ image }: { image: HeroImage }): ReactElement {
    return (
        <div className="relative mx-auto hidden aspect-square w-full max-w-md place-items-center sm:grid lg:max-w-lg">
            <div
                aria-hidden="true"
                className="absolute inset-[14%] rounded-full bg-brand/35 blur-[90px]"
            />
            <div
                aria-hidden="true"
                className="absolute inset-[6%] animate-spin-slow rounded-full border border-glow/25 [mask-image:conic-gradient(black,transparent_65%,black)] motion-reduce:animate-none"
            />
            <div
                aria-hidden="true"
                className="absolute inset-[18%] animate-spin-slow rounded-full border border-dashed border-glow/20 [animation-direction:reverse] motion-reduce:animate-none"
            />
            <Image
                alt={image.alt}
                className="relative h-auto w-[78%] animate-float-slow object-contain drop-shadow-[0_40px_80px_rgba(0,140,255,0.35)] motion-reduce:animate-none"
                fetchPriority="high"
                height={image.height}
                priority
                sizes="(min-width: 1024px) 32rem, 28rem"
                src={image.src}
                width={image.width}
            />
        </div>
    )
}
