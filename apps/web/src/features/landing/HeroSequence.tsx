'use client'

import { type ReactElement, useEffect, useRef } from 'react'

import {
    DESKTOP_QUERY,
    HERO_FRAME_COUNT,
    HERO_SIZE,
    type HeroDevice,
} from '@/features/landing/heroMedia'
import {
    frameIndex,
    frameTime,
    posterSrc,
    scrollProgress,
    videoSrc,
} from '@/features/landing/heroScroll'

const IDLE_DELAY_MS = 500
const REDUCED_MOTION_QUERY = '(prefers-reduced-motion: reduce)'
const STAGE =
    'sticky top-0 h-dvh w-dvw object-cover pt-[80px] lg:object-contain'

export function HeroSequence(): ReactElement {
    const container = useRef<HTMLDivElement>(null)
    const poster = useRef<HTMLPictureElement>(null)
    const video = useRef<HTMLVideoElement>(null)

    useEffect(() => {
        const root = container.current
        const player = video.current
        if (
            !root ||
            !player ||
            window.matchMedia(REDUCED_MOTION_QUERY).matches
        ) {
            return
        }
        const device: HeroDevice = window.matchMedia(DESKTOP_QUERY).matches
            ? 'desktop'
            : 'mobile'
        let pending = 0
        const seek = (): void => {
            const index = frameIndex(
                scrollProgress(
                    root.getBoundingClientRect(),
                    window.innerHeight
                ),
                HERO_FRAME_COUNT[device]
            )
            player.currentTime = frameTime(index)
        }
        const onScroll = (): void => {
            cancelAnimationFrame(pending)
            pending = requestAnimationFrame(seek)
        }
        const onReady = (): void => {
            seek()
            player.hidden = false
            if (poster.current) {
                poster.current.hidden = true
            }
        }
        const start = (): void => {
            player.addEventListener('loadeddata', onReady, { once: true })
            player.src = videoSrc(device)
            player.load()
        }
        const whenSettled = (): void => {
            window.setTimeout(start, IDLE_DELAY_MS)
        }
        if (document.readyState === 'complete') {
            whenSettled()
        } else {
            window.addEventListener('load', whenSettled, { once: true })
        }
        window.addEventListener('scroll', onScroll, { passive: true })
        return (): void => {
            window.removeEventListener('load', whenSettled)
            cancelAnimationFrame(pending)
            window.removeEventListener('scroll', onScroll)
            player.removeEventListener('loadeddata', onReady)
            player.removeAttribute('src')
            player.load()
        }
    }, [])

    return (
        <div
            aria-hidden
            className="relative -mt-32 h-[700vh] motion-reduce:!h-dvh lg:-mt-44 lg:h-[300vh]"
            ref={container}>
            <picture ref={poster}>
                <source media={DESKTOP_QUERY} srcSet={posterSrc('desktop')} />
                <img
                    alt=""
                    className={STAGE}
                    decoding="sync"
                    fetchPriority="high"
                    height={HERO_SIZE.mobile.height}
                    src={posterSrc('mobile')}
                    width={HERO_SIZE.mobile.width}
                />
            </picture>
            <video
                className={`${STAGE} absolute inset-0`}
                hidden
                muted
                playsInline
                preload="auto"
                ref={video}
            />
        </div>
    )
}
