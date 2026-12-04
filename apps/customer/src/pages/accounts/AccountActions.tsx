import {
    commonNotificationCreateNotificationRequestMutation,
    customerAccountCreateAccountMutation,
    type CustomerGetAccountsForCustomerViewModel,
} from '@bishy/api'
import { ConfirmDialog, LinkButton, notify } from '@bishy/dashboard'
import { apiErrorMessage } from '@bishy/dashboard/kit'
import { Button } from '@bishy/ui/components/button'
import { useMutation, useQueryClient } from '@tanstack/react-query'

import { CURRENCY_TYPE } from '@/accounts'
import { t } from '@/copy'

type Account = CustomerGetAccountsForCustomerViewModel

const NOTIFICATION_KEY = 'Account'

export function AccountActions({ account }: { account: Account }) {
    if (!account.isCreated)
        return account.canCreate ? (
            <CreateAccountButton account={account} />
        ) : (
            <NotifyButton account={account} />
        )
    return account.currency.type === CURRENCY_TYPE.preciousMetal ? (
        <>
            <LinkButton to="/metals/buy" variant="default">
                {t('customer.accounts.buy')}
            </LinkButton>
            <LinkButton to="/metals/sell">
                {t('customer.accounts.sell')}
            </LinkButton>
        </>
    ) : null
}

function CreateAccountButton({ account }: { account: Account }) {
    const queryClient = useQueryClient()
    const create = useMutation({
        ...customerAccountCreateAccountMutation(),
        onError: (error: Error) => {
            notify({ message: apiErrorMessage(error), type: 'error' })
        },
        onSuccess: async () => {
            notify({
                message: t('customer.accounts.created'),
                type: 'success',
            })
            await queryClient.invalidateQueries()
        },
    })
    return (
        <ConfirmDialog
            confirmLabel={t('customer.accounts.create')}
            description={t('customer.accounts.createDescription')}
            onConfirm={() => {
                create.mutate({ path: { currencyId: account.currency.id } })
            }}
            title={t('customer.accounts.createTitle')}>
            <Button disabled={create.isPending} type="button" variant="outline">
                {t('customer.accounts.create')}
            </Button>
        </ConfirmDialog>
    )
}

function NotifyButton({ account }: { account: Account }) {
    const queryClient = useQueryClient()
    const notifyMe = useMutation({
        ...commonNotificationCreateNotificationRequestMutation(),
        onError: (error: Error) => {
            notify({ message: apiErrorMessage(error), type: 'error' })
        },
        onSuccess: async () => {
            notify({
                message: t('customer.accounts.notifyDone'),
                type: 'success',
            })
            await queryClient.invalidateQueries()
        },
    })
    return (
        <Button
            disabled={account.isNotificationRequested || notifyMe.isPending}
            onClick={() => {
                notifyMe.mutate({
                    body: {
                        key: NOTIFICATION_KEY,
                        value: account.currency.id,
                    },
                })
            }}
            type="button"
            variant="outline">
            {account.isNotificationRequested
                ? t('customer.accounts.notified')
                : t('customer.accounts.notify')}
        </Button>
    )
}
