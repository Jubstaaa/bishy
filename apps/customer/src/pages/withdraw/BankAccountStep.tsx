import {
    customerBankAccountGetBankAccountsOptions,
    customerTransferCreateFiatWithdrawMutation,
} from '@bishy/api'
import { LinkButton, StateMessage } from '@bishy/dashboard'
import { Button } from '@bishy/ui/components/button'
import { Skeleton } from '@bishy/ui/components/skeleton'
import { useMutation, useQuery } from '@tanstack/react-query'
import { useState } from 'react'

import type { FlowSession } from '@/money/types'

import { useAccounts } from '@/accounts'
import { t } from '@/copy'

export function BankAccountStep({
    onStarted,
}: {
    onStarted: (session: FlowSession) => void
}) {
    const { defaultAccount } = useAccounts()
    const { data, isError, isPending, refetch } = useQuery(
        customerBankAccountGetBankAccountsOptions()
    )
    const create = useMutation(customerTransferCreateFiatWithdrawMutation())
    const [error, setError] = useState<null | string>(null)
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
    if (data.items.length === 0)
        return (
            <div className="flex flex-col items-center gap-4">
                <StateMessage
                    empty={{
                        hint: t('customer.withdraw.empty.hint'),
                        title: t('customer.withdraw.empty.title'),
                    }}
                    isError={false}
                    onRetry={() => undefined}
                />
                <LinkButton to="/bank-accounts/new" variant="default">
                    {t('customer.bankAccounts.addFromWithdraw')}
                </LinkButton>
            </div>
        )
    return (
        <div className="flex flex-col gap-3">
            <h2 className="text-sm font-medium">
                {t('customer.withdraw.choose')}
            </h2>
            <ul className="flex flex-col gap-3">
                {data.items.map(bank => (
                    <li key={bank.id}>
                        <Button
                            className="h-auto w-full flex-col items-start gap-1 p-4 text-left"
                            disabled={!defaultAccount || create.isPending}
                            onClick={() => {
                                if (!defaultAccount) return
                                setError(null)
                                create
                                    .mutateAsync({
                                        query: {
                                            accountId: defaultAccount.id,
                                            bankAccountId: bank.id,
                                        },
                                    })
                                    .then(created => {
                                        onStarted({
                                            currency: created.currency,
                                            expireDate: created.expireDate,
                                            label: `${created.name} · ${bank.iban}`,
                                            token: created.token,
                                        })
                                    })
                                    .catch((failure: unknown) => {
                                        setError(
                                            failure instanceof Error
                                                ? failure.message
                                                : t('customer.money.error')
                                        )
                                    })
                            }}
                            variant="outline">
                            <span className="font-medium">
                                {bank.bankName} · {bank.name}
                            </span>
                            <span className="text-sm text-muted-foreground">
                                {bank.iban}
                            </span>
                        </Button>
                    </li>
                ))}
            </ul>
            {error ? <p role="alert">{error}</p> : null}
            <LinkButton to="/bank-accounts/new">
                {t('customer.bankAccounts.addFromWithdraw')}
            </LinkButton>
        </div>
    )
}
