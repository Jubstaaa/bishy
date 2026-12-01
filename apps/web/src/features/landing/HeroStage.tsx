'use client'

import type { ReactElement, ReactNode } from 'react'

import Image from 'next/image'
import { lazy, Suspense } from 'react'
import { useInView } from 'react-intersection-observer'

import { HeroLayout } from '@/features/landing/HeroLayout'
import { NEAR_VIEWPORT } from '@/lib/nearViewport'

const HeroStageMotion = lazy(() =>
    import('@/features/landing/HeroStageMotion').then(module => ({
        default: module.HeroStageMotion,
    }))
)

export function HeroStage(props: {
    info: ReactNode
    intro: ReactNode
}): ReactElement {
    const { inView, ref } = useInView(NEAR_VIEWPORT)
    const fallback = (
        <HeroLayout
            {...props}
            introRef={ref}
            phones={
                <div className="z-20 flex w-full items-center justify-start">
                    <Image
                        alt=""
                        className="relative h-auto w-full lg:w-1/2"
                        height={2525}
                        sizes="(min-width: 1024px) 50vw, 100vw"
                        src="/images/hero.webp"
                        width={1293}
                    />
                </div>
            }
        />
    )
    return inView ? (
        <Suspense fallback={fallback}>
            <HeroStageMotion {...props} />
        </Suspense>
    ) : (
        fallback
    )
}
