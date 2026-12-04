import {
    customerBankAccountCreateBankAccountMutation,
    customerBankAccountDeleteBankAccountMutation,
    customerBankAccountUpdateBankAccountMutation,
} from '@bishy/api'
import {
    ConfirmDialog,
    notify,
    PageHeader,
    PendingButton,
    StateMessage,
    TextFormField,
} from '@bishy/dashboard'
import { apiErrorMessage, IbanField } from '@bishy/dashboard/kit'
import { Button } from '@bishy/ui/components/button'
import { Skeleton } from '@bishy/ui/components/skeleton'
import { zodResolver } from '@hookform/resolvers/zod'
import { useMutation, useQuery, useQueryClient } from '@tanstack/react-query'
import { ArrowLeft } from '@untitledui/icons'
import { useForm } from 'react-hook-form'
import { Link, useNavigate, useParams } from 'react-router'

import { bankAccountQuery } from '@/bankInstruments'
import { t } from '@/copy'
import { invalidateOperations } from '@/instruments/invalidate'
import {
    type BankAccountInput,
    type BankAccountOutput,
    bankAccountSchema,
} from '@/pages/bank-accounts/bankAccountSchema'
import { PageTitle } from '@/shell/PageTitle'

const OPERATIONS = [
    'customerBankAccountGetBankAccounts',
    'customerBankAccountGetBankAccountById',
]

export function BankAccountFormPage() {
    const { id } = useParams()
    const existing = useQuery({ ...bankAccountQuery(id ?? ''), enabled: !!id })
    const title = t(
        id
            ? 'customer.bankAccounts.form.editTitle'
            : 'customer.bankAccounts.form.addTitle'
    )
    return (
        <div className="flex max-w-xl flex-col gap-6">
            <PageTitle title={title} />
            <Link
                className="flex w-fit items-center gap-2 rounded text-sm font-medium text-brand-secondary outline-none focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-focus-ring"
                to="/bank-accounts">
                <ArrowLeft aria-hidden="true" size={16} />
                {t('customer.bankAccounts.title')}
            </Link>
            <PageHeader
                description={t('customer.bankAccounts.form.tip')}
                title={title}
            />
            {!id ? (
                <BankAccountForm />
            ) : existing.isError ? (
                <StateMessage
                    empty={{
                        hint: '',
                        title: t('customer.bankAccounts.notFound'),
                    }}
                    isError
                    onRetry={() => {
                        void existing.refetch()
                    }}
                />
            ) : existing.isPending ? (
                <Skeleton aria-busy="true" className="h-48 w-full rounded-xl" />
            ) : (
                <BankAccountForm
                    account={{
                        iban: existing.data.iban,
                        id,
                        name: existing.data.name,
                    }}
                />
            )}
        </div>
    )
}

function BankAccountForm({
    account,
}: {
    account?: { iban: string; id: string; name: string }
}) {
    const navigate = useNavigate()
    const queryClient = useQueryClient()
    const done = async (message: string) => {
        await invalidateOperations(queryClient, ...OPERATIONS)
        notify({ message, type: 'success' })
        await navigate('/bank-accounts')
    }
    const create = useMutation({
        ...customerBankAccountCreateBankAccountMutation(),
        meta: { silent: true },
    })
    const update = useMutation({
        ...customerBankAccountUpdateBankAccountMutation(),
        meta: { silent: true },
    })
    const remove = useMutation(customerBankAccountDeleteBankAccountMutation())
    const { control, handleSubmit } = useForm<
        BankAccountInput,
        unknown,
        BankAccountOutput
    >({
        defaultValues: { iban: account?.iban ?? '', name: account?.name ?? '' },
        resolver: zodResolver(bankAccountSchema),
    })
    const saving = account ? update : create
    const failure = [create, update, remove].find(({ isError }) => isError)
    return (
        <form
            className="flex flex-col gap-4"
            noValidate
            onSubmit={event => {
                void handleSubmit(async body => {
                    if (account)
                        await update.mutateAsync({
                            body,
                            path: { id: account.id },
                        })
                    else await create.mutateAsync({ body })
                    await done(t('customer.bankAccounts.saved'))
                })(event).catch(() => undefined)
            }}>
            <TextFormField
                autoComplete="off"
                control={control}
                label={t('customer.bankAccounts.form.name')}
                name="name"
            />
            <IbanField
                control={control}
                label={t('customer.bankAccounts.form.iban')}
                name="iban"
            />
            {failure ? (
                <p role="alert">{apiErrorMessage(failure.error)}</p>
            ) : null}
            <div className="flex flex-wrap gap-3">
                <PendingButton
                    isPending={saving.isPending}
                    size="lg"
                    type="submit">
                    {t('customer.bankAccounts.form.save')}
                </PendingButton>
                {account ? (
                    <ConfirmDialog
                        confirmLabel={t('customer.bankAccounts.delete.confirm')}
                        description={t(
                            'customer.bankAccounts.delete.description'
                        )}
                        onConfirm={() => {
                            remove.mutate(
                                { path: { id: account.id } },
                                {
                                    onSuccess: () => {
                                        void done(
                                            t('customer.bankAccounts.deleted')
                                        )
                                    },
                                }
                            )
                        }}
                        title={t('customer.bankAccounts.delete.title')}>
                        <Button type="button" variant="outline">
                            {t('customer.bankAccounts.delete.confirm')}
                        </Button>
                    </ConfirmDialog>
                ) : null}
            </div>
        </form>
    )
}
