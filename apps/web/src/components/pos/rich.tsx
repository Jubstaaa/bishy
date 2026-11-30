import type { ReactElement, ReactNode } from 'react'

export const accent = (chunks: ReactNode): ReactElement => (
    <span className="text-accent">{chunks}</span>
)

export const accentOnNewLine = (chunks: ReactNode): ReactElement => (
    <>
        <br /> {accent(chunks)}
    </>
)
