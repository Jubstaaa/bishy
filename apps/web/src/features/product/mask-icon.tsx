import type { ReactElement } from 'react'

const MASKS = {
    'bar-chart-square-down':
        'mask-[url(/images/icons/bar-chart-square-down.svg)]',
    'digital': 'mask-[url(/images/icons/digital.svg)]',
} as const

export function MaskIcon({
    name,
    size,
}: {
    name: keyof typeof MASKS
    size: string
}): ReactElement {
    return (
        <span
            aria-hidden
            className={`${size} shrink-0 bg-current mask-contain mask-center mask-no-repeat ${MASKS[name]}`}
        />
    )
}
