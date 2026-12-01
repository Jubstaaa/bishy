import type { CustomerGetFortuneWheelsForCustomerViewModel } from '@bishy/api'

import { t } from '@/copy'
import { labelPosition, segmentPath } from '@/pages/wheel/wheelGeometry'
import { WHEEL_TYPE, wheelItemLabel } from '@/pages/wheel/wheelItemLabel'

const SEGMENT_FILL = {
    [WHEEL_TYPE.pass]: 'fill-muted',
    [WHEEL_TYPE.reward]: 'fill-primary',
    [WHEEL_TYPE.tryAgain]: 'fill-secondary',
} as const

const SEGMENT_TEXT = {
    [WHEEL_TYPE.pass]: 'fill-muted-foreground',
    [WHEEL_TYPE.reward]: 'fill-primary-foreground',
    [WHEEL_TYPE.tryAgain]: 'fill-secondary-foreground',
} as const

export function FortuneWheel({
    animated,
    items,
    onSettled,
    rotation,
}: {
    animated: boolean
    items: CustomerGetFortuneWheelsForCustomerViewModel[]
    onSettled: () => void
    rotation: number
}) {
    return (
        <div className="relative mx-auto aspect-square w-full max-w-sm">
            <div
                aria-hidden="true"
                className="absolute top-0 left-1/2 z-10 size-0 -translate-x-1/2 border-x-[10px] border-t-[18px] border-x-transparent border-t-foreground"
            />
            <svg
                aria-label={t('customer.wheel.title')}
                className="size-full rounded-full ring-4 ring-foreground/10"
                onTransitionEnd={onSettled}
                role="img"
                style={{
                    transform: `rotate(${String(rotation)}deg)`,
                    transition: animated
                        ? 'transform 6s cubic-bezier(0.17, 0.67, 0.12, 1)'
                        : 'none',
                }}
                viewBox="0 0 200 200">
                {items.map((item, index) => {
                    const { angle, x, y } = labelPosition(index, items.length)
                    return (
                        <g key={item.id}>
                            <path
                                className={SEGMENT_FILL[item.type]}
                                d={segmentPath(index, items.length)}
                                stroke="var(--background)"
                                strokeWidth="1"
                            />
                            <text
                                className={`${SEGMENT_TEXT[item.type]} text-[9px] font-semibold`}
                                dominantBaseline="middle"
                                textAnchor="middle"
                                transform={`rotate(${String(angle)} ${String(x)} ${String(y)})`}
                                x={x}
                                y={y}>
                                {wheelItemLabel(item)}
                            </text>
                        </g>
                    )
                })}
            </svg>
        </div>
    )
}
