import type { ReactElement } from 'react'

import type { LogoTone } from './MaskedLogo'

import symbol from './assets/bishy-symbol.svg'
import { MaskedLogo } from './MaskedLogo'

interface LogoMarkProps {
    alt: string
    className?: string
    tone?: LogoTone
}

export const LogoMark = ({
    alt,
    className,
    tone = 'auto',
}: LogoMarkProps): ReactElement => (
    <MaskedLogo alt={alt} className={className} src={symbol} tone={tone} />
)
