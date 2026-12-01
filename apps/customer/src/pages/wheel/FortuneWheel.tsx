import type { CustomerGetFortuneWheelsForCustomerViewModel } from '@bishy/api'

import { t } from '@/copy'
import { labelPosition, segmentPath } from '@/pages/wheel/wheelGeometry'
import { WHEEL_TYPE, wheelItemLabel } from '@/pages/wheel/wheelItemLabel'

const SEGMENT_FILL = {
    [WHEEL_TYPE.pass]: 'fill-utility-neutral-200',
    [WHEEL_TYPE.reward]: 'fill-brand-700',
    [WHEEL_TYPE.tryAgain]: 'fill-utility-brand-100',
} as const

const SEGMENT_TEXT = {
    [WHEEL_TYPE.pass]: 'fill-utility-neutral-700',
    [WHEEL_TYPE.reward]: 'fill-white',
    [WHEEL_TYPE.tryAgain]: 'fill-utility-brand-700',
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
                className="absolute top-0 left-1/2 z-10 size-0 -translate-x-1/2 border-x-[10px] border-t-[18px] border-x-transparent border-t-fg-primary"
            />
            <svg
                aria-label={t('customer.wheel.title')}
                className="size-full rounded-full ring-4 ring-ui-secondary"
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
                                stroke="var(--color-bg-primary)"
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
