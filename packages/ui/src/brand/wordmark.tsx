import type { ReactElement } from 'react'

import type { LogoTone } from './masked-logo'

import { MaskedLogo } from './masked-logo'

const SOURCE = new URL('./assets/bishy-wordmark.svg', import.meta.url).href

interface WordmarkProps {
    alt: string
    className?: string
    tone?: LogoTone
}

export const Wordmark = ({
    alt,
    className,
    tone = 'brand',
}: WordmarkProps): ReactElement => (
    <MaskedLogo alt={alt} className={className} src={SOURCE} tone={tone} />
)
