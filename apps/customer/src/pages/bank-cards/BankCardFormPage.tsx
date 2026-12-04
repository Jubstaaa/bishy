import {
    customerBankCardCreateBankCardMutation,
    customerBankCardDeleteBankCardMutation,
    customerBankCardUpdateBankCardMutation,
} from '@bishy/api'
import {
    ConfirmDialog,
    notify,
    PageHeader,
    PendingButton,
    StateMessage,
    TextFormField,
} from '@bishy/dashboard'
import { apiErrorMessage, CardNumberField } from '@bishy/dashboard/kit'
import { Button } from '@bishy/ui/components/button'
import { Skeleton } from '@bishy/ui/components/skeleton'
import { zodResolver } from '@hookform/resolvers/zod'
import { useMutation, useQuery, useQueryClient } from '@tanstack/react-query'
import { ArrowLeft } from '@untitledui/icons'
import { useState } from 'react'
import { useForm } from 'react-hook-form'
import { Link, useNavigate, useParams } from 'react-router'

import { bankCardQuery } from '@/bankInstruments'
import { maskedNumber } from '@/cards'
import { t } from '@/copy'
import { CvvField, ExpiryField } from '@/instruments/cardFields'
import { splitExpiry } from '@/instruments/cardSchemas'
import { invalidateOperations } from '@/instruments/invalidate'
import { submitSecret } from '@/instruments/submitSecret'
import {
    type BankCardCreateInput,
    type BankCardCreateOutput,
    bankCardCreateSchema,
    type BankCardRenameInput,
    bankCardRenameSchema,
} from '@/pages/bank-cards/bankCardSchema'
import { PageTitle } from '@/shell/PageTitle'

const OPERATIONS = [
    'customerBankCardGetBankCards',
    'customerBankCardGetBankCardById',
]
const EMPTY_CREATE: BankCardCreateInput = {
    cvv: '',
    expiry: '',
    name: '',
    number: '',
}

export function BankCardFormPage() {
    const { id } = useParams()
    const existing = useQuery({ ...bankCardQuery(id ?? ''), enabled: !!id })
    const title = t(
        id
            ? 'customer.bankCards.form.editTitle'
            : 'customer.bankCards.form.addTitle'
    )
    return (
        <div className="flex max-w-xl flex-col gap-6">
            <PageTitle title={title} />
            <Link
                className="flex w-fit items-center gap-2 rounded text-sm font-medium text-brand-secondary outline-none focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-focus-ring"
                to="/bank-cards">
                <ArrowLeft aria-hidden="true" size={16} />
                {t('customer.bankCards.title')}
            </Link>
            <PageHeader
                description={t(
                    id
                        ? 'customer.bankCards.form.editTip'
                        : 'customer.bankCards.form.tip'
                )}
                title={title}
            />
            {!id ? (
                <CreateBankCardForm />
            ) : existing.isError ? (
                <StateMessage
                    empty={{
                        hint: '',
                        title: t('customer.bankCards.notFound'),
                    }}
                    isError
                    onRetry={() => {
                        void existing.refetch()
                    }}
                />
            ) : existing.isPending ? (
                <Skeleton aria-busy="true" className="h-48 w-full rounded-xl" />
            ) : (
                <EditBankCardForm
                    card={{
                        id,
                        lastFour: existing.data.lastFour,
                        name: existing.data.name,
                    }}
                />
            )}
        </div>
    )
}

function CreateBankCardForm() {
    const finish = useFinish()
    const create = useMutation({
        ...customerBankCardCreateBankCardMutation(),
        gcTime: 0,
    })
    const [error, setError] = useState<null | string>(null)
    const { control, handleSubmit, reset } = useForm<
        BankCardCreateInput,
        unknown,
        BankCardCreateOutput
    >({
        defaultValues: EMPTY_CREATE,
        resolver: zodResolver(bankCardCreateSchema),
    })
    return (
        <form
            className="flex flex-col gap-4"
            noValidate
            onSubmit={event => {
                void handleSubmit(async ({ cvv, expiry, name, number }) => {
                    const failure = await submitSecret(create, {
                        body: { cvv, name, number, ...splitExpiry(expiry) },
                    })
                    reset(EMPTY_CREATE)
                    setError(failure)
                    if (failure === null)
                        await finish(t('customer.bankCards.saved'))
                })(event).catch(() => undefined)
            }}>
            <TextFormField
                autoComplete="off"
                control={control}
                label={t('customer.bankCards.form.name')}
                name="name"
            />
            <CardNumberField
                control={control}
                label={t('customer.cardFields.number')}
                name="number"
            />
            <div className="grid gap-4 sm:grid-cols-2">
                <ExpiryField control={control} name="expiry" />
                <CvvField control={control} name="cvv" />
            </div>
            {error ? <p role="alert">{error}</p> : null}
            <PendingButton
                className="w-fit"
                isPending={create.isPending}
                size="lg"
                type="submit">
                {t('customer.bankCards.form.save')}
            </PendingButton>
        </form>
    )
}

function EditBankCardForm({
    card,
}: {
    card: { id: string; lastFour: string; name: string }
}) {
    const finish = useFinish()
    const update = useMutation({
        ...customerBankCardUpdateBankCardMutation(),
        meta: { silent: true },
    })
    const remove = useMutation(customerBankCardDeleteBankCardMutation())
    const { control, handleSubmit } = useForm<
        BankCardRenameInput,
        unknown,
        BankCardRenameInput
    >({
        defaultValues: { name: card.name },
        resolver: zodResolver(bankCardRenameSchema),
    })
    const failure = [update, remove].find(({ isError }) => isError)
    return (
        <form
            className="flex flex-col gap-4"
            noValidate
            onSubmit={event => {
                void handleSubmit(async body => {
                    await update.mutateAsync({ body, path: { id: card.id } })
                    await finish(t('customer.bankCards.saved'))
                })(event).catch(() => undefined)
            }}>
            <p className="text-sm text-tertiary tabular-nums">
                {t('customer.cardFields.number')}: {maskedNumber(card.lastFour)}
            </p>
            <TextFormField
                autoComplete="off"
                control={control}
                label={t('customer.bankCards.form.name')}
                name="name"
            />
            {failure ? (
                <p role="alert">{apiErrorMessage(failure.error)}</p>
            ) : null}
            <div className="flex flex-wrap gap-3">
                <PendingButton
                    isPending={update.isPending}
                    size="lg"
                    type="submit">
                    {t('customer.bankCards.form.save')}
                </PendingButton>
                <ConfirmDialog
                    confirmLabel={t('customer.bankCards.delete.confirm')}
                    description={t('customer.bankCards.delete.description')}
                    onConfirm={() => {
                        remove.mutate(
                            { path: { id: card.id } },
                            {
                                onSuccess: () => {
                                    void finish(t('customer.bankCards.deleted'))
                                },
                            }
                        )
                    }}
                    title={t('customer.bankCards.delete.title')}>
                    <Button type="button" variant="outline">
                        {t('customer.bankCards.delete.confirm')}
                    </Button>
                </ConfirmDialog>
            </div>
        </form>
    )
}

function useFinish() {
    const navigate = useNavigate()
    const queryClient = useQueryClient()
    return async (message: string) => {
        await invalidateOperations(queryClient, ...OPERATIONS)
        notify({ message, type: 'success' })
        await navigate('/bank-cards')
    }
}
