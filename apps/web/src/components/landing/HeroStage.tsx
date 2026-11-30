'use client'

import type { ReactElement, ReactNode } from 'react'

import Image from 'next/image'
import { lazy, Suspense } from 'react'

import { HeroLayout } from '@/components/landing/HeroLayout'
import { useHydrated } from '@/lib/useHydrated'

const HeroStageMotion = lazy(() =>
    import('@/components/landing/HeroStageMotion').then(module => ({
        default: module.HeroStageMotion,
    }))
)

export function HeroStage(props: {
    info: ReactNode
    intro: ReactNode
}): ReactElement {
    const fallback = (
        <HeroLayout
            {...props}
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
    return useHydrated() ? (
        <Suspense fallback={fallback}>
            <HeroStageMotion {...props} />
        </Suspense>
    ) : (
        fallback
    )
}
