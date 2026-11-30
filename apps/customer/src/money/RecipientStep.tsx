import { customerFriendGetFriendsOptions } from '@bishy/api'
import {
    PendingButton,
    SelectFormField,
    StateMessage,
    TextFormField,
} from '@bishy/dashboard'
import { Button } from '@bishy/ui/components/button'
import { zodResolver } from '@hookform/resolvers/zod'
import { useQuery } from '@tanstack/react-query'
import { useState } from 'react'
import { useForm, useWatch } from 'react-hook-form'

import type { FlowSession } from '@/money/types'

import { useAccounts } from '@/accounts'
import { t } from '@/copy'
import {
    RECIPIENT_METHODS,
    type RecipientMethod,
    type RecipientQuery,
    recipientSchema,
    type RecipientValues,
    toRecipientQuery,
} from '@/money/recipient'

export function RecipientStep({
    create,
    methods = RECIPIENT_METHODS,
    onStarted,
}: {
    create: (
        query: RecipientQuery & { AccountId: string }
    ) => Promise<FlowSession>
    methods?: readonly RecipientMethod[]
    onStarted: (session: FlowSession) => void
}) {
    const { defaultAccount, isError, refetch } = useAccounts()
    const [error, setError] = useState<null | string>(null)
    const { control, formState, handleSubmit } = useForm<RecipientValues>({
        defaultValues: { holder: '', method: 'phone', value: '' },
        resolver: zodResolver(recipientSchema),
    })
    const method = useWatch({ control, name: 'method' })
    if (isError)
        return (
            <StateMessage
                isError
                onRetry={() => {
                    void refetch()
                }}
            />
        )
    const begin = async (recipient: RecipientQuery) => {
        if (!defaultAccount) return
        try {
            onStarted(
                await create({ ...recipient, AccountId: defaultAccount.id })
            )
        } catch (failure) {
            setError(
                failure instanceof Error
                    ? failure.message
                    : t('customer.money.error')
            )
        }
    }
    return (
        <div className="flex flex-col gap-6">
            <form
                className="flex flex-col gap-4"
                noValidate
                onSubmit={event => {
                    void handleSubmit(values =>
                        begin(toRecipientQuery(values))
                    )(event)
                }}>
                <SelectFormField
                    control={control}
                    label={t('customer.money.recipient.method')}
                    name="method"
                    options={methods.map(item => ({
                        label: t(`customer.money.recipient.methods.${item}`),
                        value: item,
                    }))}
                />
                <TextFormField
                    autoComplete="off"
                    control={control}
                    inputMode={method === 'phone' ? 'tel' : 'text'}
                    label={t(`customer.money.recipient.fields.${method}`)}
                    name="value"
                />
                {method === 'iban' ? (
                    <TextFormField
                        autoComplete="off"
                        control={control}
                        label={t('customer.money.recipient.holder')}
                        name="holder"
                    />
                ) : null}
                {error ? <p role="alert">{error}</p> : null}
                <PendingButton
                    className="self-start"
                    disabled={!defaultAccount}
                    isPending={formState.isSubmitting}
                    type="submit">
                    {t('customer.money.recipient.next')}
                </PendingButton>
            </form>
            <Friends
                onPick={friendId => {
                    void begin({ FriendId: friendId })
                }}
            />
        </div>
    )
}

function Friends({ onPick }: { onPick: (friendId: string) => void }) {
    const { data } = useQuery(customerFriendGetFriendsOptions())
    if (!data?.items.length) return null
    return (
        <section
            aria-label={t('customer.money.friends')}
            className="flex flex-col gap-2">
            <h2 className="text-sm font-medium">
                {t('customer.money.friends')}
            </h2>
            <ul className="flex flex-wrap gap-2">
                {data.items.map(friend => (
                    <li key={friend.id}>
                        <Button
                            onClick={() => {
                                onPick(friend.id)
                            }}
                            type="button"
                            variant="outline">
                            {friend.name} {friend.surname}
                        </Button>
                    </li>
                ))}
            </ul>
        </section>
    )
}
