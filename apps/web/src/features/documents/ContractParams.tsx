'use client'

import { getTranslator } from '@bishy/i18n'
import { useSearchParams } from 'next/navigation'
import { type ReactElement, Suspense } from 'react'

import { cleanParam } from '@/features/documents/cleanParam'

export function ContractNotice(): ReactElement {
    return (
        <Suspense>
            <Notice />
        </Suspense>
    )
}

export function ContractParam({ name }: { name: string }): ReactElement {
    return (
        <Suspense>
            <Value name={name} />
        </Suspense>
    )
}

function Notice(): null | ReactElement {
    const query = useSearchParams()
    if (query.size === 0) {
        return null
    }
    return (
        <p
            className="border-ui-secondary bg-ui-primary rounded-lg border px-4 py-3 text-sm"
            role="note">
            {getTranslator()('contract.notice')}
        </p>
    )
}

function Value({ name }: { name: string }): ReactElement {
    return <>{cleanParam(useSearchParams().get(name))}</>
}
