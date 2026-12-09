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
            <Image
                alt={image.alt}
                className="relative h-auto w-[78%] object-contain"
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
