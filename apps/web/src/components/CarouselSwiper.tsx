'use client'

import 'swiper/css'

import type { ReactElement, ReactNode } from 'react'
import type { SwiperOptions } from 'swiper/types'

import { Autoplay, Navigation } from 'swiper/modules'
import { Swiper, SwiperSlide } from 'swiper/react'

const PREVIOUS = '[data-carousel-previous]'
const NEXT = '[data-carousel-next]'
const NAV_BUTTON =
    'mt-8 flex size-8 items-center justify-center rounded-full bg-[#D2D2D7]/60 text-black/60 shadow-md focus:outline-none'

export function CarouselSwiper({
    breakpoints = { 1024: { slidesPerView: 4, spaceBetween: 100 } },
    nextLabel,
    previousLabel,
    slides,
    slidesPerView = 1.4,
    spaceBetween = 60,
}: {
    breakpoints?: SwiperOptions['breakpoints']
    nextLabel: string
    previousLabel: string
    slides: readonly ReactNode[]
    slidesPerView?: number
    spaceBetween?: number
}): ReactElement {
    return (
        <>
            <Swiper
                autoplay
                breakpoints={breakpoints}
                className="h-full w-full"
                loop
                modules={[Navigation, Autoplay]}
                navigation={{ nextEl: NEXT, prevEl: PREVIOUS }}
                slidesPerView={slidesPerView}
                spaceBetween={spaceBetween}>
                {slides.map((slide, index) => (
                    <SwiperSlide key={index}>{slide}</SwiperSlide>
                ))}
            </Swiper>
            <div className="z-10 flex items-center justify-end space-x-2">
                <button
                    aria-label={previousLabel}
                    className={NAV_BUTTON}
                    data-carousel-previous
                    type="button">
                    <span
                        aria-hidden
                        className="icon-[fa6-solid--chevron-left] size-4"
                    />
                </button>
                <button
                    aria-label={nextLabel}
                    className={NAV_BUTTON}
                    data-carousel-next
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
