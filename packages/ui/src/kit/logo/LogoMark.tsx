import type { ReactElement } from 'react'

import type { LogoTone } from './MaskedLogo'

import { MaskedLogo } from './MaskedLogo'

const SOURCE = new URL('./assets/bishy-symbol.svg', import.meta.url).href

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
    <MaskedLogo alt={alt} className={className} src={SOURCE} tone={tone} />
)
