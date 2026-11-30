'use client'

import type { ReactElement, ReactNode } from 'react'

import Autoplay from 'embla-carousel-autoplay'
import useEmblaCarousel from 'embla-carousel-react'

import { CarouselSlides } from '@/components/carousel/CarouselSlides'

const AUTOPLAY = { delay: 3000 }
const NAV_BUTTON =
    'mt-8 flex size-8 items-center justify-center rounded-full bg-[#D2D2D7]/60 text-black/60 shadow-md focus:outline-none'

export function CarouselEmbla({
    nextLabel,
    previousLabel,
    slideClassName,
    slides,
    spaceClassName,
}: {
    nextLabel: string
    previousLabel: string
    slideClassName: string
    slides: readonly ReactNode[]
    spaceClassName: string
}): ReactElement {
    const [viewport, api] = useEmblaCarousel({ loop: true }, [
        Autoplay(AUTOPLAY),
    ])
    return (
        <>
            <CarouselSlides
                slideClassName={slideClassName}
                slides={slides}
                spaceClassName={spaceClassName}
                viewport={viewport}
            />
            <div className="z-10 flex items-center justify-end space-x-2">
                <button
                    aria-label={previousLabel}
                    className={NAV_BUTTON}
                    onClick={() => api?.scrollPrev()}
                    type="button">
                    <span
                        aria-hidden
                        className="icon-[fa6-solid--chevron-left] size-4"
                    />
                </button>
                <button
                    aria-label={nextLabel}
                    className={NAV_BUTTON}
                    onClick={() => api?.scrollNext()}
                    type="button">
                    <span
                        aria-hidden
                        className="icon-[fa6-solid--chevron-right] size-4"
                    />
                </button>
            </div>
        </>
    )
}
