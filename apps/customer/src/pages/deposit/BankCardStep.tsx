import { customerTransferCreateFiatDepositMutation } from '@bishy/api'
import { ConfirmDialog, LinkButton, StateMessage } from '@bishy/dashboard'
import { Button } from '@bishy/ui/components/button'
import { Skeleton } from '@bishy/ui/components/skeleton'
import { useMutation, useQuery } from '@tanstack/react-query'
import { useState } from 'react'

import type { FlowSession } from '@/money/types'

import { useAccounts } from '@/accounts'
import { bankCardsQuery } from '@/bankInstruments'
import { maskedNumber } from '@/cards'
import { t } from '@/copy'

export function BankCardStep({
    onStarted,
}: {
    onStarted: (session: FlowSession) => void
}) {
    const { defaultAccount } = useAccounts()
    const { data, isError, isPending, refetch } = useQuery(bankCardsQuery())
    const create = useMutation(customerTransferCreateFiatDepositMutation())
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
            <div className="flex flex-col items-start gap-3">
                <StateMessage
                    empty={{
                        hint: t('customer.deposit.card.empty.hint'),
                        title: t('customer.deposit.card.empty.title'),
                    }}
                    isError={false}
                    onRetry={() => undefined}
                />
                <AddCardLink />
            </div>
        )
    const start = (card: (typeof data.items)[number]) => {
        if (!defaultAccount) return
        setError(null)
        create
            .mutateAsync({
                query: { accountId: defaultAccount.id, bankCardId: card.id },
            })
            .then(created => {
                onStarted({
                    currency: created.currency,
                    expireDate: created.expireDate,
                    label: `${card.name} · ${maskedNumber(card.lastFour)}`,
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
    }
    return (
        <div className="flex flex-col gap-3">
            <h2 className="text-sm font-medium">
                {t('customer.deposit.card.choose')}
            </h2>
            <ul className="flex flex-col gap-3">
                {data.items.map(card => (
                    <li key={card.id}>
                        <ConfirmDialog
                            confirmLabel={t(
                                'customer.deposit.card.warning.confirm'
                            )}
                            description={t(
                                'customer.deposit.card.warning.description'
                            )}
                            onConfirm={() => {
                                start(card)
                            }}
                            title={t('customer.deposit.card.warning.title')}>
                            <Button
                                className="h-auto w-full flex-col items-start gap-1 p-4 text-left"
                                disabled={!defaultAccount || create.isPending}
                                variant="outline">
                                <span className="font-medium">{card.name}</span>
                                <span className="text-sm text-muted-foreground">
                                    {maskedNumber(card.lastFour)}
                                </span>
                            </Button>
                        </ConfirmDialog>
                    </li>
                ))}
            </ul>
            {error ? <p role="alert">{error}</p> : null}
            <AddCardLink />
        </div>
    )
}

function AddCardLink() {
    return (
        <LinkButton to="/bank-cards/new">
            {t('customer.bankCards.add')}
        </LinkButton>
    )
}
