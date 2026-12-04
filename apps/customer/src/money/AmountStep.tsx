import type { ReactNode } from 'react'

import { PendingButton, TextFormField } from '@bishy/dashboard'
import { Button } from '@bishy/ui/components/button'
import { zodResolver } from '@hookform/resolvers/zod'
import { useForm } from 'react-hook-form'

import { t } from '@/copy'
import {
    amountFormSchema,
    type AmountFormValues,
    type AmountSubmission,
    parseAmount,
} from '@/money/amount'

export function AmountStep({
    extra,
    onBack,
    onSubmit,
    withNote,
}: {
    extra?: ReactNode
    onBack: () => void
    onSubmit: (values: AmountSubmission) => Promise<void>
    withNote: boolean
}) {
    const { control, formState, handleSubmit } = useForm<AmountFormValues>({
        defaultValues: { amount: '', description: '' },
        resolver: zodResolver(amountFormSchema),
    })
    return (
        <form
            className="flex flex-col gap-4"
            noValidate
            onSubmit={event => {
                void handleSubmit(({ amount, description }) =>
                    onSubmit({ amount: parseAmount(amount), description })
                )(event)
            }}>
            <TextFormField
                autoComplete="off"
                control={control}
                inputMode="decimal"
                label={t('customer.money.amount.label')}
                name="amount"
            />
            {extra}
            {withNote ? (
                <TextFormField
                    autoComplete="off"
                    control={control}
                    label={t('customer.money.amount.description')}
                    name="description"
                />
            ) : null}
            <div className="flex flex-col-reverse gap-3 sm:flex-row sm:justify-between">
                <Button
                    onClick={onBack}
                    size="lg"
                    type="button"
                    variant="outline">
                    {t('customer.money.back')}
                </Button>
                <PendingButton
                    isPending={formState.isSubmitting}
                    size="lg"
                    type="submit">
                    {t('customer.money.amount.next')}
                </PendingButton>
            </div>
        </form>
    )
}
