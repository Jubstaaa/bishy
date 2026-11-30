'use client'

import { m, type MotionValue, useScroll, useTransform } from 'motion/react'
import { type ReactElement, type ReactNode, useRef } from 'react'

interface PhoneValues {
    left: [string, string]
    perspective: [number, number]
    rotateX: [number, number]
    rotateY: [number, number]
    rotateZ: [number, number]
    scale: [number, number]
    top: [number, number]
}

const DESKTOP: PhoneValues = {
    left: ['75%', '0%'],
    perspective: [900, 1000],
    rotateX: [60, 0],
    rotateY: [-2, 0],
    rotateZ: [6, 0],
    scale: [3, 1],
    top: [-200, 0],
}

const MOBILE: PhoneValues = {
    left: ['0', '0'],
    perspective: [500, 800],
    rotateX: [45, 0],
    rotateY: [0, 0],
    rotateZ: [0, 0],
    scale: [1.5, 1],
    top: [-50, 0],
}

const RANGE = [0, 1]

export function HeroStage({
    info,
    intro,
}: {
    info: ReactNode
    intro: ReactNode
}): ReactElement {
    const ref = useRef<HTMLElement>(null)
    const { scrollYProgress } = useScroll({
        offset: ['-160px start', 'end start'],
        target: ref,
    })
    return (
        <>
            <section
                className="flex flex-col items-center justify-center gap-6"
                ref={ref}>
                {intro}
            </section>
            <div className="mt-0 flex w-full items-center justify-between gap-5 lg:mt-40">
                <div className="flex w-full flex-col justify-between gap-16 lg:flex-row lg:gap-0">
                    <Phone
                        className="z-20 hidden w-full items-center justify-start lg:flex"
                        progress={scrollYProgress}
                        values={DESKTOP}
                    />
                    <Phone
                        className="z-20 flex w-full items-center justify-start lg:hidden"
                        progress={scrollYProgress}
                        values={MOBILE}
                    />
                    {info}
                </div>
            </div>
        </>
    )
}

function Phone({
    className,
    progress,
    values,
}: {
    className: string
    progress: MotionValue<number>
    values: PhoneValues
}): ReactElement {
    const perspective = useTransform(progress, RANGE, values.perspective)
    const left = useTransform(progress, RANGE, values.left)
    const top = useTransform(progress, RANGE, values.top)
    const scale = useTransform(progress, RANGE, values.scale)
    const rotateX = useTransform(progress, RANGE, values.rotateX)
    const rotateY = useTransform(progress, RANGE, values.rotateY)
    const rotateZ = useTransform(progress, RANGE, values.rotateZ)
    return (
        <m.div className={className} style={{ perspective }}>
            <m.img
                alt=""
                className="relative h-auto w-full lg:w-1/2"
                loading="lazy"
                src="/images/hero.webp"
                style={{
                    left,
                    rotateX,
                    rotateY,
                    rotateZ,
                    scale,
                    top,
                    transformStyle: 'preserve-3d',
                }}
            />
        </m.div>
    )
}
