'use client'

import {
    domAnimation,
    LazyMotion,
    m,
    useScroll,
    useTransform,
} from 'motion/react'
import { type ReactElement, type ReactNode, useRef } from 'react'

import { ReviewsLayout, ROW_CLASS } from '@/components/landing/ReviewsLayout'
import { REVIEWS_TRAVEL } from '@/components/landing/reviewsTravel'

export function ReviewsStageMotion({
    bottom,
    header,
    top,
}: {
    bottom: ReactNode
    header: ReactNode
    top: ReactNode
}): ReactElement {
    const ref = useRef<HTMLDivElement>(null)
    const { scrollYProgress } = useScroll({
        offset: ['start end', 'end start'],
        target: ref,
    })
    const topX = useTransform(scrollYProgress, [0, 1], [0, -REVIEWS_TRAVEL])
    const bottomX = useTransform(scrollYProgress, [0, 1], [-REVIEWS_TRAVEL, 0])
    return (
        <LazyMotion features={domAnimation}>
            <ReviewsLayout
                bottomRow={
                    <m.div className={ROW_CLASS} style={{ x: bottomX }}>
                        {bottom}
                    </m.div>
                }
                header={header}
                stageRef={ref}
                topRow={
                    <m.div className={ROW_CLASS} style={{ x: topX }}>
                        {top}
                    </m.div>
                }
            />
        </LazyMotion>
    )
}
