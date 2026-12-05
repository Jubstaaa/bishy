'use client'

import type { ReactElement, ReactNode } from 'react'

import dynamic from 'next/dynamic'
import { useCallback, useRef, useState } from 'react'
import { useInView } from 'react-intersection-observer'

import { useSceneGate } from '@/features/scene/use-scene-gate'

const CardScene = dynamic(() => import('@/features/scene/card-scene'), {
    ssr: false,
})

export function HeroStage({
    children,
    fallback,
}: {
    children: ReactNode
    fallback: ReactNode
}): ReactElement {
    const gate = useSceneGate()
    const [shown, setShown] = useState(false)
    const root = useRef<HTMLDivElement>(null)
    const { inView, ref } = useInView({ initialInView: true })
    const reveal = useCallback(() => {
        setShown(true)
    }, [])
    return (
        <div className="relative" ref={root}>
            {gate ? (
                <div
                    aria-hidden="true"
                    className={`pointer-events-none absolute inset-0 transition-opacity duration-1000 ${shown ? 'opacity-100' : 'opacity-0'}`}
                    data-scene={shown ? 'ready' : 'loading'}
                    ref={ref}>
                    <CardScene
                        active={inView}
                        eventSource={root}
                        onReady={reveal}
                    />
                </div>
            ) : null}
            <div className="relative container mx-auto grid min-h-[calc(100svh-6rem)] items-center gap-10 px-6 pb-20 md:px-12 lg:grid-cols-[1.15fr_1fr] lg:pb-28">
                {children}
                <div
                    className={`relative h-[26rem] transition-opacity duration-700 lg:h-[42rem] ${shown ? 'opacity-0' : 'opacity-100'}`}>
                    <div
                        aria-hidden="true"
                        className="absolute inset-[12%] rounded-full bg-brand/30 blur-[90px]"
                    />
                    {fallback}
                </div>
            </div>
        </div>
    )
}
