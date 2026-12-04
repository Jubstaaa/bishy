import type { ReactElement, ReactNode } from 'react'

export const accent = (chunks: ReactNode): ReactElement => (
    <span className="text-brand-secondary">{chunks}</span>
)

export const accentOnNewLine = (chunks: ReactNode): ReactElement => (
    <>
        <br /> {accent(chunks)}
    </>
)
