'use client'

import { type ReactElement, useEffect, useRef } from 'react'

import type { SequenceDevice } from '@/config/assets'

import {
    frameCount,
    frameIndex,
    frameSrc,
    nearestLoaded,
    preloadFrames,
    scrollProgress,
    SEQUENCE_SIZE,
} from '@/lib/sequence'

const DESKTOP_QUERY = '(min-width: 1024px)'

export function HeroSequence({
    assetBase,
}: {
    assetBase: string
}): ReactElement {
    const container = useRef<HTMLDivElement>(null)
    const poster = useRef<HTMLPictureElement>(null)
    const frames = useRef<HTMLImageElement>(null)

    useEffect(() => {
        const root = container.current
        const display = frames.current
        if (!root || !display) {
            return
        }
        const device: SequenceDevice = window.matchMedia(DESKTOP_QUERY).matches
            ? 'desktop'
            : 'mobile'
        const urls = Array.from({ length: frameCount(device) }, (_, index) =>
            frameSrc(assetBase, device, index)
        )
        const loaded = new Set<number>()
        let cancelled = false
        let pending = 0

        const show = (): void => {
            const target = frameIndex(
                scrollProgress(
                    root.getBoundingClientRect(),
                    window.innerHeight
                ),
                urls.length
            )
            const index = nearestLoaded(target, loaded)
            if (loaded.size > 0) {
                display.src = urls[index] ?? display.src
                display.hidden = false
                if (poster.current) {
                    poster.current.hidden = true
                }
            }
        }
        const onScroll = (): void => {
            cancelAnimationFrame(pending)
            pending = requestAnimationFrame(show)
        }
        const observer = new IntersectionObserver(
            entries => {
                if (entries.some(entry => entry.isIntersecting)) {
                    observer.disconnect()
                    void preloadFrames(
                        urls,
                        index => {
                            loaded.add(index)
                            show()
                        },
                        () => cancelled
                    )
                }
            },
            { rootMargin: '800px 0px' }
        )
        observer.observe(root)
        window.addEventListener('scroll', onScroll, { passive: true })
        return (): void => {
            cancelled = true
            observer.disconnect()
            cancelAnimationFrame(pending)
            window.removeEventListener('scroll', onScroll)
        }
    }, [assetBase])

    const posterSrc = (device: SequenceDevice): string =>
        frameSrc(assetBase, device, 0)
    const stage = 'sticky top-0 h-dvh w-dvw object-cover lg:object-contain'

    return (
        <div
            aria-hidden
            className="relative h-[700vh] lg:h-[300vh]"
            ref={container}>
            <picture ref={poster}>
                <source media={DESKTOP_QUERY} srcSet={posterSrc('desktop')} />
                <img
                    alt=""
                    className={stage}
                    height={SEQUENCE_SIZE.mobile.height}
                    loading="lazy"
                    src={posterSrc('mobile')}
                    width={SEQUENCE_SIZE.mobile.width}
                />
            </picture>
            {/* eslint-disable-next-line @next/next/no-img-element -- frames are swapped imperatively on scroll, which next/image would re-render */}
            <img
                alt=""
                className={`${stage} absolute inset-0`}
                hidden
                ref={frames}
            />
        </div>
    )
}
