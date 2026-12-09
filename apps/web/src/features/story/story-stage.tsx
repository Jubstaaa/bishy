'use client'

import type { Messages } from '@bishy/i18n'

import {
    motion,
    type MotionValue,
    useMotionValueEvent,
    useReducedMotion,
    useScroll,
    useTransform,
} from 'motion/react'
import { useTheme } from 'next-themes'
import dynamic from 'next/dynamic'
import {
    type ReactElement,
    type ReactNode,
    useCallback,
    useRef,
    useState,
} from 'react'
import { useInView } from 'react-intersection-observer'

import type { ScreenProps } from '@/features/story/phone-screens'

import { AuroraBackdrop } from '@/components/effects/aurora-backdrop'
import { useSceneGate, useSceneSupport } from '@/features/scene/use-scene-gate'
import {
    type ChapterId,
    CHAPTERS,
    nearestChapter,
} from '@/features/story/chapters'
import { CssPhone } from '@/features/story/css-phone'

const PhoneScene = dynamic(() => import('@/features/story/phone-scene'), {
    ssr: false,
})

const LAST_CHAPTER_HOLD = 0.86

export type ChapterContent = Record<ChapterId, ReactNode>

type StoryCopy = Messages['home']['story']

export function StoryStage({
    chapters,
    layers,
    screen,
    scrollHint,
}: {
    chapters: ChapterContent
    layers: StoryCopy['layers']
    screen: ScreenProps
    scrollHint: string
}): ReactElement {
    const track = useRef<HTMLElement>(null)
    const stage = useRef<HTMLDivElement>(null)
    const gate = useSceneGate({ eager: true, wideOnly: false })
    const supported = useSceneSupport(false)
    const reduced = useReducedMotion() === true
    const { resolvedTheme } = useTheme()
    const [ready, setReady] = useState(false)
    const [active, setActive] = useState(0)
    const { inView, ref: watch } = useInView({ initialInView: true })
    const { scrollYProgress: scrolled } = useScroll({
        offset: ['start start', 'end end'],
        target: track,
    })
    const scrollYProgress = useTransform(
        scrolled,
        [0, LAST_CHAPTER_HOLD],
        [0, 1]
    )
    useMotionValueEvent(scrollYProgress, 'change', value => {
        setActive(nearestChapter(value))
    })
    const reveal = useCallback(() => {
        setReady(true)
    }, [])
    const chapter = CHAPTERS[active] ?? 'wallet'
    return (
        <section
            aria-labelledby="hero-title"
            className="relative -mt-24 h-[520svh] lg:-mt-32"
            ref={track}>
            <div
                className="sticky top-0 isolate flex h-svh flex-col overflow-hidden pt-16"
                ref={stage}>
                <AuroraBackdrop floor />
                {gate ? (
                    <div
                        aria-hidden="true"
                        className={`absolute inset-0 transition-opacity duration-1000 ${ready ? 'opacity-100' : 'opacity-0'}`}
                        data-scene={ready ? 'ready' : 'loading'}
                        ref={watch}>
                        <PhoneScene
                            active={inView}
                            chapter={chapter}
                            dark={resolvedTheme !== 'light'}
                            eventSource={stage}
                            layers={layers}
                            onReady={reveal}
                            progress={scrollYProgress}
                            screen={screen}
                        />
                    </div>
                ) : null}
                <div className="relative container mx-auto grid flex-1 grid-rows-[auto_1fr] items-center gap-4 px-6 md:px-12 lg:grid-cols-[1.1fr_1fr] lg:grid-rows-1">
                    <div className="grid pt-6 lg:pt-0">
                        {CHAPTERS.map((id, index) => (
                            <Chapter
                                active={index === active}
                                index={index}
                                key={id}
                                progress={scrollYProgress}>
                                {chapters[id]}
                            </Chapter>
                        ))}
                    </div>
                    <div
                        aria-hidden="true"
                        className={`relative h-full transition-opacity duration-700 ${ready ? 'opacity-0' : 'opacity-100'}`}>
                        <div className="absolute top-1/2 left-1/2 -translate-1/2 scale-[0.38] sm:scale-[0.47] lg:scale-[0.65] xl:scale-[0.76]">
                            {supported === false ? (
                                <CssPhone
                                    chapter={chapter}
                                    progress={scrollYProgress}
                                    still={reduced}
                                    {...screen}
                                />
                            ) : null}
                        </div>
                    </div>
                </div>
                <Rail active={active} label={scrollHint} />
            </div>
            <div
                aria-hidden="true"
                className="absolute inset-x-0 bottom-0 h-svh"
                id="get-app"
            />
        </section>
    )
}

function Chapter({
    active,
    children,
    index,
    progress,
}: {
    active: boolean
    children: ReactNode
    index: number
    progress: MotionValue<number>
}): ReactElement {
    const last = CHAPTERS.length - 1
    const at = index / last
    const step = 1 / last
    const edge = (offset: number) => clamp(at + step * offset)
    const first = index === 0
    const final = index === last
    const opacity = useTransform(
        progress,
        [edge(-0.6), edge(-0.25), edge(0.25), edge(0.6)],
        [first ? 1 : 0, 1, 1, final ? 1 : 0]
    )
    const y = useTransform(
        progress,
        [edge(-0.6), at, edge(0.6)],
        [first ? 0 : 48, 0, final ? 0 : -48]
    )
    return (
        <motion.div
            className="col-start-1 row-start-1"
            inert={!active}
            style={{ opacity, y }}>
            {children}
        </motion.div>
    )
}

function clamp(value: number): number {
    return Math.min(Math.max(value, 0), 1)
}

function Rail({
    active,
    label,
}: {
    active: number
    label: string
}): ReactElement {
    return (
        <div className="pointer-events-none absolute right-6 bottom-8 hidden flex-col items-center gap-3 text-xs tracking-[0.3em] text-muted-foreground uppercase lg:flex">
            <span className="[writing-mode:vertical-rl]">{label}</span>
            <ol className="flex flex-col gap-2">
                {CHAPTERS.map((id, index) => (
                    <li
                        className={`w-1 rounded-full transition-all duration-500 ${index === active ? 'h-8 bg-glow' : 'h-3 bg-foreground/20'}`}
                        key={id}
                    />
                ))}
            </ol>
        </div>
    )
}
