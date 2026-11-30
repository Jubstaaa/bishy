'use client'

import type { CSSProperties, ReactElement, ReactNode } from 'react'

import { lazy, Suspense } from 'react'

import { ReviewsLayout, ROW_CLASS } from '@/components/landing/ReviewsLayout'
import { REVIEWS_TRAVEL } from '@/components/landing/reviewsTravel'
import { useHydrated } from '@/lib/useHydrated'

const ReviewsStageMotion = lazy(() =>
    import('@/components/landing/ReviewsStageMotion').then(module => ({
        default: module.ReviewsStageMotion,
    }))
)

const TOP_START: CSSProperties = { transform: 'translateX(0)' }
const BOTTOM_START: CSSProperties = {
    transform: `translateX(${String(-REVIEWS_TRAVEL)}px)`,
}

export function ReviewsStage(props: {
    bottom: ReactNode
    header: ReactNode
    top: ReactNode
}): ReactElement {
    const { bottom, header, top } = props
    const fallback = (
        <ReviewsLayout
            bottomRow={
                <div className={ROW_CLASS} style={BOTTOM_START}>
                    {bottom}
                </div>
            }
            header={header}
            topRow={
                <div className={ROW_CLASS} style={TOP_START}>
                    {top}
                </div>
            }
        />
    )
    return useHydrated() ? (
        <Suspense fallback={fallback}>
            <ReviewsStageMotion {...props} />
        </Suspense>
    ) : (
        fallback
    )
}
