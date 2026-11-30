import type { ReactElement } from 'react'

import type { LogoTone } from './MaskedLogo'

import wordmark from './assets/bishy-wordmark.svg'
import { MaskedLogo } from './MaskedLogo'

interface WordmarkProps {
    alt: string
    className?: string
    tone?: LogoTone
}

export const Wordmark = ({
    alt,
    className,
    tone = 'auto',
}: WordmarkProps): ReactElement => (
    <MaskedLogo alt={alt} className={className} src={wordmark} tone={tone} />
)
