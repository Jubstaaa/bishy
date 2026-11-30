import { customerFriendCreateFriendMutation } from '@bishy/api'
import {
    notify,
    PageHeader,
    PendingButton,
    SelectFormField,
    TextFormField,
} from '@bishy/dashboard'
import { zodResolver } from '@hookform/resolvers/zod'
import { useMutation, useQueryClient } from '@tanstack/react-query'
import { useForm, useWatch } from 'react-hook-form'
import { useNavigate } from 'react-router'

import { t } from '@/copy'
import { AccountCodeScan } from '@/friends/AccountCodeScan'
import {
    FRIEND_METHODS,
    friendSchema,
    type FriendValues,
    toFriendBody,
} from '@/friends/friendSchema'
import { PageTitle } from '@/shell/PageTitle'

export function AddFriendPage() {
    const navigate = useNavigate()
    const queryClient = useQueryClient()
    const create = useMutation(customerFriendCreateFriendMutation())
    const { control, formState, handleSubmit, setValue } =
        useForm<FriendValues>({
            defaultValues: { method: 'accountCode', value: '' },
            resolver: zodResolver(friendSchema),
        })
    const method = useWatch({ control, name: 'method' })
    return (
        <div className="flex max-w-xl flex-col gap-6">
            <PageTitle title={t('customer.friends.add.title')} />
            <PageHeader
                description={t('customer.friends.add.tip')}
                title={t('customer.friends.add.title')}
            />
            <form
                className="flex flex-col gap-4"
                noValidate
                onSubmit={event => {
                    void handleSubmit(async values => {
                        try {
                            await create.mutateAsync({
                                body: toFriendBody(values),
                            })
                            notify({
                                message: t('customer.friends.add.added'),
                                type: 'success',
                            })
                            await queryClient.invalidateQueries()
                            await navigate('/friends')
                        } catch (error) {
                            notify({
                                message:
                                    error instanceof Error
                                        ? error.message
                                        : t('customer.money.error'),
                                type: 'error',
                            })
                        }
                    })(event)
                }}>
                <SelectFormField
                    control={control}
                    label={t('customer.friends.add.method')}
                    name="method"
                    options={FRIEND_METHODS.map(item => ({
                        label: t(`customer.friends.add.methods.${item}`),
                        value: item,
                    }))}
                />
                <TextFormField
                    autoComplete="off"
                    control={control}
                    inputMode={method === 'phone' ? 'tel' : 'text'}
                    label={t(`customer.friends.add.${method}`)}
                    name="value"
                />
                <div className="flex flex-wrap gap-2">
                    <PendingButton
                        isPending={formState.isSubmitting}
                        type="submit">
                        {t('customer.friends.add.submit')}
                    </PendingButton>
                    <AccountCodeScan
                        onCode={code => {
                            setValue('method', 'accountCode')
                            setValue('value', code, { shouldValidate: true })
                        }}
                        onInvalid={() => undefined}
                    />
                </div>
            </form>
        </div>
    )
}
