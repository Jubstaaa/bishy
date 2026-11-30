import type { CSSProperties, ReactElement } from 'react'

import { cx } from '../utils/cx'

export type LogoTone = 'auto' | 'brand' | 'white'

const toneClass: Record<LogoTone, string> = {
    auto: 'text-fg-brand-primary dark:text-white',
    brand: 'text-fg-brand-primary',
    white: 'text-white',
}

interface MaskedLogoProps {
    alt: string
    className?: string
    src: string
    tone: LogoTone
}

export const MaskedLogo = ({
    alt,
    className,
    src,
    tone,
}: MaskedLogoProps): ReactElement => {
    const mask: CSSProperties = {
        mask: `url("${src}") center / contain no-repeat`,
        WebkitMask: `url("${src}") center / contain no-repeat`,
    }

    return (
        <span
            aria-label={alt}
            className={cx(
                'relative inline-block h-6 shrink-0',
                toneClass[tone],
                className
            )}
            role="img">
            <img
                alt=""
                aria-hidden="true"
                className="invisible h-full w-auto"
                src={src}
            />
            <span
                aria-hidden="true"
                className="absolute inset-0 bg-current"
                style={mask}
            />
        </span>
    )
}
