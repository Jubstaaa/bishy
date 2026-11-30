'use client'

import {
    domAnimation,
    LazyMotion,
    m,
    type MotionValue,
    useScroll,
    useTransform,
} from 'motion/react'
import { type ReactElement, type ReactNode, useRef } from 'react'

import { HeroLayout } from '@/components/landing/HeroLayout'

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
const DESKTOP_CLASS = 'z-20 hidden w-full items-center justify-start lg:flex'
const MOBILE_CLASS = 'z-20 flex w-full items-center justify-start lg:hidden'

export function HeroStageMotion({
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
        <LazyMotion features={domAnimation}>
            <HeroLayout
                info={info}
                intro={intro}
                introRef={ref}
                phones={
                    <>
                        <Phone
                            className={DESKTOP_CLASS}
                            progress={scrollYProgress}
                            values={DESKTOP}
                        />
                        <Phone
                            className={MOBILE_CLASS}
                            progress={scrollYProgress}
                            values={MOBILE}
                        />
                    </>
                }
            />
        </LazyMotion>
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
