'use client'

import type { ReactElement, ReactNode } from 'react'

import { lazy, Suspense } from 'react'

import type { CarouselSwiper } from '@/components/CarouselSwiper'

import { useHydrated } from '@/lib/useHydrated'

const Swiper = lazy(() =>
    import('@/components/CarouselSwiper').then(module => ({
        default: module.CarouselSwiper,
    }))
)

type SwiperProps = Parameters<typeof CarouselSwiper>[0]

export function Carousel({
    slideClassName = 'w-[70%] lg:w-1/4',
    spaceClassName = 'gap-[60px] lg:gap-[100px]',
    ...props
}: SwiperProps & {
    slideClassName?: string
    spaceClassName?: string
}): ReactElement {
    const fallback = (
        <div className={`flex overflow-hidden ${spaceClassName}`}>
            {props.slides.map((slide: ReactNode, index: number) => (
                <div className={`shrink-0 ${slideClassName}`} key={index}>
                    {slide}
                </div>
            ))}
        </div>
    )
    return useHydrated() ? (
        <Suspense fallback={fallback}>
            <Swiper {...props} />
        </Suspense>
    ) : (
        fallback
    )
}
