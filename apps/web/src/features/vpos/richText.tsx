import type { ReactElement, ReactNode } from 'react'

import { GRADIENT_TEXT } from '@/components/layout/surfaces'

export const accent = (chunks: ReactNode): ReactElement => (
    <span className="text-brand-secondary">{chunks}</span>
)

export const accentOnNewLine = (chunks: ReactNode): ReactElement => (
    <>
        <br /> {accent(chunks)}
    </>
)

export const glowOnNewLine = (chunks: ReactNode): ReactElement => (
    <>
        <br /> <span className={GRADIENT_TEXT}>{chunks}</span>
    </>
)
