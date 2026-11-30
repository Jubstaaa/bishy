import { commonUserChangePasswordMutation } from '@bishy/api/query'
import { zUserChangePasswordModel } from '@bishy/api/schemas'
import { TextFormField } from '@bishy/dashboard'
import { Button, Card } from '@heroui/react'
import { zodResolver } from '@hookform/resolvers/zod'
import { useNotification } from '@refinedev/core'
import { useMutation } from '@tanstack/react-query'
import { useForm } from 'react-hook-form'
import { z } from 'zod'

import { t } from '@/copy'

const required = z.string().min(1, t('merchant.profile.password.required'))

const schema = zUserChangePasswordModel
    .extend({
        currentPassword: required,
        newPassword: required,
        newPasswordVerify: required,
    })
    .refine(values => values.newPassword === values.newPasswordVerify, {
        error: t('merchant.profile.password.mismatch'),
        path: ['newPasswordVerify'],
    })

type Values = z.infer<typeof schema>

const EMPTY: Values = {
    currentPassword: '',
    newPassword: '',
    newPasswordVerify: '',
}

export function PasswordForm() {
    const { open } = useNotification()
    const { mutateAsync } = useMutation(commonUserChangePasswordMutation())
    const { control, formState, handleSubmit, reset } = useForm<Values>({
        defaultValues: EMPTY,
        resolver: zodResolver(schema),
    })
    const submit = handleSubmit(async values => {
        try {
            await mutateAsync({ body: values })
            reset(EMPTY)
            open?.({
                message: t('merchant.profile.password.success'),
                type: 'success',
            })
        } catch (error) {
            open?.({
                message: error instanceof Error ? error.message : String(error),
                type: 'error',
            })
        }
    })
    return (
        <Card>
            <Card.Header>
                <h2 className="text-lg font-semibold">
                    {t('merchant.profile.password.title')}
                </h2>
            </Card.Header>
            <Card.Content>
                <form
                    className="flex max-w-sm flex-col gap-4"
                    noValidate
                    onSubmit={event => {
                        void submit(event)
                    }}>
                    <TextFormField
                        control={control}
                        label={t('merchant.profile.password.current')}
                        name="currentPassword"
                        type="password"
                    />
                    <TextFormField
                        control={control}
                        label={t('merchant.profile.password.new')}
                        name="newPassword"
                        type="password"
                    />
                    <TextFormField
                        control={control}
                        label={t('merchant.profile.password.verify')}
                        name="newPasswordVerify"
                        type="password"
                    />
                    <Button isPending={formState.isSubmitting} type="submit">
                        {t('merchant.profile.password.submit')}
                    </Button>
                </form>
            </Card.Content>
        </Card>
    )
}
