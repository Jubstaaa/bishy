'use client'

import type { ReactElement, ReactNode } from 'react'

import { lazy, Suspense } from 'react'
import { useInView } from 'react-intersection-observer'

import { CarouselSlides } from '@/components/carousel/CarouselSlides'
import { NEAR_VIEWPORT } from '@/lib/nearViewport'

const Embla = lazy(() =>
    import('@/components/carousel/CarouselEmbla').then(module => ({
        default: module.CarouselEmbla,
    }))
)

export function Carousel({
    nextLabel,
    previousLabel,
    slideClassName = 'w-[70%] lg:w-1/4',
    slides,
    spaceClassName = 'gap-[60px] lg:gap-[100px]',
}: {
    nextLabel: string
    previousLabel: string
    slideClassName?: string
    slides: readonly ReactNode[]
    spaceClassName?: string
}): ReactElement {
    const { inView, ref } = useInView(NEAR_VIEWPORT)
    const fallback = (
        <CarouselSlides
            slideClassName={slideClassName}
            slides={slides}
            spaceClassName={spaceClassName}
            viewport={ref}
        />
    )
    return inView ? (
        <Suspense fallback={fallback}>
            <Embla
                nextLabel={nextLabel}
                previousLabel={previousLabel}
                slideClassName={slideClassName}
                slides={slides}
                spaceClassName={spaceClassName}
            />
        </Suspense>
    ) : (
        fallback
    )
}
