import { StateMessage } from '@bishy/dashboard'
import { Button } from '@bishy/ui/components/button'
import { Skeleton } from '@bishy/ui/components/skeleton'
import { useState } from 'react'

import type { FlowSession } from '@/money/types'
import type {
    MetalCreated,
    MetalOperations,
} from '@/pages/metals/metalFlowTypes'

import { CURRENCY_TYPE, useAccounts } from '@/accounts'
import { t } from '@/copy'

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
                setError(
                    failure instanceof Error
                        ? failure.message
                        : t('customer.money.error')
                )
            })
    }
    return (
        <div className="flex flex-col gap-3">
            <h2 className="text-sm font-medium">
                {t('customer.metals.choose')}
            </h2>
            <ul className="flex flex-col gap-3">
                {metals.map(account => (
                    <li key={account.id}>
                        <Button
                            className="h-auto w-full items-start p-4 text-left"
                            disabled={!defaultAccount}
                            onClick={() => {
                                start(account.id, account.title)
                            }}
                            variant="outline">
                            {account.title}
                        </Button>
                    </li>
                ))}
            </ul>
            {error ? <p role="alert">{error}</p> : null}
        </div>
    )
}
