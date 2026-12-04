import {
    LinkButton,
    PageHeader,
    PendingButton,
    StateMessage,
} from '@bishy/dashboard'
import { apiErrorMessage } from '@bishy/dashboard/kit'
import { Skeleton } from '@bishy/ui/components/skeleton'
import { useQuery } from '@tanstack/react-query'
import { useState } from 'react'

import { useAccounts } from '@/accounts'
import { useCardTypes, useCreateCard } from '@/cards'
import { t } from '@/copy'
import { profileQuery } from '@/profileQuery'
import { PageTitle } from '@/shell/PageTitle'

export function CardCreatePage() {
    const { data: profile } = useQuery(profileQuery())
    const { defaultAccount } = useAccounts()
    const types = useCardTypes()
    const create = useCreateCard()
    const [chosen, setChosen] = useState<string>()
    const selected = chosen ?? types.data?.items[0]?.id
    return (
        <div className="flex max-w-xl flex-col gap-6">
            <PageTitle title={t('customer.cards.create.title')} />
            <PageHeader
                description={t('customer.cards.create.tip')}
                title={t('customer.cards.create.title')}
            />
            {create.isSuccess ? (
                <div className="flex flex-col gap-4" role="status">
                    <p>{t('customer.cards.create.success')}</p>
                    <LinkButton to="/cards">
                        {t('customer.cards.title')}
                    </LinkButton>
                </div>
            ) : types.isError ? (
                <StateMessage
                    isError
                    onRetry={() => {
                        void types.refetch()
                    }}
                />
            ) : types.isPending ? (
                <Skeleton aria-busy="true" className="h-32 w-full rounded-xl" />
            ) : profile && !profile.canRequestCard ? (
                <p role="alert">{t('customer.cards.create.notAllowed')}</p>
            ) : types.data.items.length === 0 ? (
                <p role="status">{t('customer.cards.create.noTypes')}</p>
            ) : (
                <form
                    className="flex flex-col gap-4"
                    onSubmit={event => {
                        event.preventDefault()
                        if (!defaultAccount || !selected) return
                        create.mutate({
                            body: {
                                accountId: defaultAccount.id,
                                cardTypeId: selected,
                            },
                        })
                    }}>
                    <fieldset className="flex flex-col gap-3">
                        <legend className="mb-2 text-sm font-medium">
                            {t('customer.cards.create.types')}
                        </legend>
                        {types.data.items.map(type => (
                            <label
                                className="grid cursor-pointer grid-cols-[auto_1fr] gap-x-3 gap-y-1 rounded-xl p-4 ring-1 ring-ui-secondary has-checked:ring-2 has-checked:ring-brand has-focus-visible:ring-2 has-focus-visible:outline-2 focus-visible:outline-focus-ring"
                                htmlFor={`card-type-${type.id}`}
                                key={type.id}>
                                <input
                                    checked={selected === type.id}
                                    className="row-span-2 mt-1"
                                    id={`card-type-${type.id}`}
                                    name="cardType"
                                    onChange={() => {
                                        setChosen(type.id)
                                    }}
                                    type="radio"
                                    value={type.id}
                                />
                                <span className="font-medium">{type.name}</span>
                                <span className="text-sm text-tertiary">
                                    {type.description}
                                </span>
                            </label>
                        ))}
                    </fieldset>
                    {defaultAccount ? null : (
                        <p role="alert">
                            {t('customer.cards.create.noAccount')}
                        </p>
                    )}
                    {create.isError ? (
                        <p role="alert">{apiErrorMessage(create.error)}</p>
                    ) : null}
                    <PendingButton
                        className="w-fit"
                        disabled={!defaultAccount || !selected}
                        isPending={create.isPending}
                        type="submit">
                        {t('customer.cards.create.submit')}
                    </PendingButton>
                </form>
            )}
        </div>
    )
}
