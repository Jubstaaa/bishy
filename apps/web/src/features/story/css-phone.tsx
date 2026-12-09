'use client'

import type { ReactElement } from 'react'

import { motion, type MotionValue, useTransform } from 'motion/react'

import type { ChapterId } from '@/features/story/chapters'

import { poseAt } from '@/features/story/chapters'
import { DEVICE, IphoneFrame } from '@/features/story/iphone-frame'
import { PhoneScreens, type ScreenProps } from '@/features/story/phone-screens'

const DEGREES = 180 / Math.PI

export function CssPhone({
    chapter,
    progress,
    still,
    ...screen
}: ScreenProps & {
    chapter: ChapterId
    progress: MotionValue<number>
    still: boolean
}): ReactElement {
    const rotateY = useTransform(progress, value =>
        still ? 0 : poseAt(value).rotation[1] * DEGREES
    )
    const rotateX = useTransform(progress, value =>
        still ? 0 : poseAt(value).rotation[0] * DEGREES
    )
    return (
        <div className="[perspective:1600px]" data-scene="still">
            <motion.div
                className="relative [transform-style:preserve-3d]"
                style={{
                    height: DEVICE.height,
                    rotateX,
                    rotateY,
                    width: DEVICE.width,
                }}>
                <div className="absolute inset-0 [backface-visibility:hidden]">
                    <IphoneFrame>
                        <PhoneScreens active={chapter} {...screen} />
                    </IphoneFrame>
                </div>
                <div className="absolute inset-0 flex items-start justify-start rounded-[68px] bg-[linear-gradient(145deg,#e7ebf1,#aeb7c4)] p-6 [backface-visibility:hidden] [transform:rotateY(180deg)] dark:bg-[linear-gradient(145deg,#2a3242,#141a24)]">
                    <div className="grid size-28 grid-cols-2 gap-2 rounded-[1.75rem] bg-black/70 p-3">
                        {[0, 1, 2].map(lens => (
                            <span
                                className="rounded-full bg-[radial-gradient(circle_at_35%_35%,#4b5568,#05070c_60%)] ring-2 ring-white/10"
                                key={lens}
                            />
                        ))}
                    </div>
                </div>
            </motion.div>
        </div>
    )
}
