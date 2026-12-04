import { StatusAlert } from '@bishy/dashboard'
import { StateMessage } from '@bishy/dashboard'
import { apiErrorMessage } from '@bishy/dashboard/kit'
import { Skeleton } from '@bishy/ui/components/skeleton'
import { useState } from 'react'

import type { FlowSession } from '@/money/types'
import type {
    MetalCreated,
    MetalOperations,
} from '@/pages/metals/metal-flow-types'

import { CURRENCY_TYPE, useAccounts } from '@/accounts'
import { t } from '@/copy'
import { ChoiceButton } from '@/money/choice-button'

export function MetalAccountStep({
    create,
    onStarted,
}: {
    create: MetalOperations['create']
    onStarted: (session: FlowSession, created: MetalCreated) => void
}) {
    const { created, defaultAccount, isError, isPending, refetch } =
        useAccounts()
    const [error, setError] = useState<null | string>(null)
    const metals = created.filter(
        ({ currency }) => currency.type === CURRENCY_TYPE.preciousMetal
    )
    if (isError)
        return (
            <StateMessage
                isError
                onRetry={() => {
                    void refetch()
                }}
            />
        )
    if (isPending)
        return <Skeleton aria-busy="true" className="h-24 w-full rounded-2xl" />
    if (metals.length === 0)
        return (
            <StateMessage
                empty={{
                    hint: t('customer.metals.empty.hint'),
                    title: t('customer.metals.empty.title'),
                }}
                isError={false}
                onRetry={() => undefined}
            />
        )
    const start = (metalAccountId: string, title: string) => {
        if (!defaultAccount) return
        setError(null)
        create({ fiatAccountId: defaultAccount.id, metalAccountId })
            .then(started => {
                onStarted(
                    {
                        currency: started.currency,
                        expireDate: started.expireDate,
                        label: title,
                        token: started.token,
                    },
                    started
                )
            })
            .catch((failure: unknown) => {
                setError(apiErrorMessage(failure))
            })
    }
    return (
        <div className="flex flex-col gap-3">
            <h2 className="text-sm font-medium text-foreground">
                {t('customer.metals.choose')}
            </h2>
            <ul className="flex flex-col gap-3">
                {metals.map(account => (
                    <li key={account.id}>
                        <ChoiceButton
                            disabled={!defaultAccount}
                            onClick={() => {
                                start(account.id, account.title)
                            }}>
                            <span className="font-medium text-foreground">
                                {account.title}
                            </span>
                        </ChoiceButton>
                    </li>
                ))}
            </ul>
            {error ? <StatusAlert tone="error">{error}</StatusAlert> : null}
        </div>
    )
}
