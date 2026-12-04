import { PendingButton, SelectFormField, TextFormField } from '@bishy/dashboard'
import { zodResolver } from '@hookform/resolvers/zod'
import { useForm, useWatch } from 'react-hook-form'
import { useSearchParams } from 'react-router'

import { t } from '@/copy'
import { AccountCodeScan } from '@/friends/account-code-scan'
import { accountCodeOf } from '@/friends/app-links'
import {
    type RecipientMethod,
    type RecipientQuery,
    recipientSchema,
    type RecipientValues,
    toRecipientQuery,
} from '@/money/recipient'

export function RecipientForm({
    disabled,
    error,
    methods,
    onBegin,
    onError,
}: {
    disabled: boolean
    error: null | string
    methods: readonly RecipientMethod[]
    onBegin: (recipient: RecipientQuery) => Promise<void>
    onError: (message: null | string) => void
}) {
    const [params] = useSearchParams()
    const linkedCode = accountCodeOf(params.get('accountCode') ?? '')
    const canScan = methods.includes('accountCode')
    const { control, formState, handleSubmit, setValue } =
        useForm<RecipientValues>({
            defaultValues:
                linkedCode && canScan
                    ? { holder: '', method: 'accountCode', value: linkedCode }
                    : { holder: '', method: 'phone', value: '' },
            resolver: zodResolver(recipientSchema),
        })
    const method = useWatch({ control, name: 'method' })
    return (
        <form
            className="flex flex-col gap-4"
            noValidate
            onSubmit={event => {
                void handleSubmit(values => onBegin(toRecipientQuery(values)))(
                    event
                )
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
            <div className="flex flex-wrap gap-2">
                <PendingButton
                    disabled={disabled}
                    isPending={formState.isSubmitting}
                    size="lg"
                    type="submit">
                    {t('customer.money.recipient.next')}
                </PendingButton>
                {canScan ? (
                    <AccountCodeScan
                        label={t('customer.qr.send')}
                        onCode={code => {
                            onError(null)
                            setValue('method', 'accountCode')
                            setValue('value', code, { shouldValidate: true })
                        }}
                        onInvalid={() => {
                            onError(
                                t(
                                    'customer.money.recipient.invalid.accountCode'
                                )
                            )
                        }}
                    />
                ) : null}
            </div>
        </form>
    )
}
