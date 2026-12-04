import type { ReactElement, ReactNode } from 'react'

import Image from 'next/image'

import { SURFACE_CARD } from '@/components/layout/surfaces'

export interface CutoutImage {
    alt: string
    height: number
    src: string
    width: number
}

export function PhotoCard({
    className = '',
    image,
}: {
    className?: string
    image: { alt: string; position: string; src: string }
}): ReactElement {
    return (
        <div className={`${SURFACE_CARD} min-h-72 ${className}`}>
            <Image
                alt={image.alt}
                className={`object-cover transition-transform duration-500 group-hover:scale-[1.03] ${image.position}`}
                fill
                sizes="(min-width: 1024px) 60vw, 90vw"
                src={image.src}
            />
        </div>
    )
}

export function SoftCard({
    children,
    className = '',
    image,
}: {
    children: ReactNode
    className?: string
    image?: CutoutImage
}): ReactElement {
    return (
        <article
            className={`${SURFACE_CARD} bg-muted/50 p-8 lg:min-h-[22rem] lg:flex-row lg:p-10 ${className}`}>
            <div
                className={`relative z-10 flex flex-col justify-center gap-4 ${image ? 'lg:w-3/5' : ''}`}>
                {children}
            </div>
            {image ? (
                <Image
                    alt={image.alt}
                    className="mx-auto -mb-8 mt-8 h-72 w-auto object-contain object-bottom transition-transform duration-500 group-hover:scale-[1.03] lg:absolute lg:right-6 lg:bottom-0 lg:m-0 lg:h-[92%]"
                    height={image.height}
                    sizes="(min-width: 1024px) 14rem, 10rem"
                    src={image.src}
                    width={image.width}
                />
            ) : null}
        </article>
    )
}
