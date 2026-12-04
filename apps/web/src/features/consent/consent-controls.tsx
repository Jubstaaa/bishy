'use client'

import type { ReactElement, ReactNode } from 'react'

import type { Consent } from '@/features/consent/consent'

import { setConsent, useConsent } from '@/features/consent/use-consent'

export function ConsentChoice({
    children,
    className,
    value,
}: {
    children: ReactNode
    className: string
    value: Exclude<Consent, 'unset'>
}): ReactElement {
    return (
        <button
            className={className}
            onClick={() => {
                setConsent(value)
            }}
            type="button">
            {children}
        </button>
    )
}

export function ConsentGate({
    children,
}: {
    children: ReactNode
}): null | ReactNode {
    return useConsent() === 'unset' ? children : null
}
