'use client'

import type { ReactElement } from 'react'

import { useSearchParams } from 'next/navigation'

export function QueryValue({ name }: { name: string }): ReactElement {
    return <>{useSearchParams().get(name)}</>
}
