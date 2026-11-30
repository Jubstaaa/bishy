import type { z } from 'zod'

import { commonUserChangePasswordMutation } from '@bishy/api/query'
import { zUserChangePasswordModel } from '@bishy/api/schemas'
import {
    Card,
    CardContent,
    CardHeader,
    CardTitle,
} from '@bishy/ui/components/card'
import { zodResolver } from '@hookform/resolvers/zod'
import { useMutation } from '@tanstack/react-query'
import { useForm } from 'react-hook-form'

import { PendingButton } from '../components/PendingButton'
import { t } from '../copy'
import { notify } from '../notify'
import { apiErrorMessage } from './apiErrorMessage'
import { TextFormField } from './fields'
import { secretSchemas } from './secretSchemas'

export type SecretKind = 'password' | 'pin'

const schemas = {
    password: zUserChangePasswordModel.extend({
        currentPassword: secretSchemas.password,
        newPassword: secretSchemas.password,
        newPasswordVerify: secretSchemas.password,
    }),
    pin: zUserChangePasswordModel.extend({
        currentPassword: secretSchemas.pin,
        newPassword: secretSchemas.pin,
        newPasswordVerify: secretSchemas.pin,
    }),
} as const

type Values = z.infer<typeof zUserChangePasswordModel>

const EMPTY: Values = {
    currentPassword: '',
    newPassword: '',
    newPasswordVerify: '',
}

export function PasswordForm({
    kind = 'password',
    onSuccess,
}: {
    kind?: SecretKind
    onSuccess?: () => void
}) {
    const { mutateAsync } = useMutation({
        ...commonUserChangePasswordMutation(),
        meta: { silent: true },
    })
    const schema = schemas[kind].refine(
        values => values.newPassword === values.newPasswordVerify,
        {
            error: t(`dashboard.${kind}.mismatch`),
            path: ['newPasswordVerify'],
        }
    )
    const { control, formState, handleSubmit, reset } = useForm<Values>({
        defaultValues: EMPTY,
        resolver: zodResolver(schema),
    })
    const submit = handleSubmit(async values => {
        try {
            await mutateAsync({ body: values })
            reset(EMPTY)
            notify({
                message: t(`dashboard.${kind}.success`),
                type: 'success',
            })
            onSuccess?.()
        } catch (error) {
            notify({
                message: apiErrorMessage(error),
                type: 'error',
            })
        }
    })
    const field = {
        autoComplete: 'off',
        control,
        inputMode: kind === 'pin' ? ('numeric' as const) : ('text' as const),
        type: 'password',
    }
    return (
        <Card>
            <CardHeader>
                <CardTitle>{t(`dashboard.${kind}.title`)}</CardTitle>
            </CardHeader>
            <CardContent>
                <form
                    className="flex max-w-sm flex-col gap-4"
                    noValidate
                    onSubmit={event => {
                        void submit(event)
                    }}>
                    <TextFormField
                        {...field}
                        label={t(`dashboard.${kind}.current`)}
                        name="currentPassword"
                    />
                    <TextFormField
                        {...field}
                        label={t(`dashboard.${kind}.new`)}
                        name="newPassword"
                    />
                    <TextFormField
                        {...field}
                        label={t(`dashboard.${kind}.verify`)}
                        name="newPasswordVerify"
                    />
                    <PendingButton
                        className="self-start"
                        isPending={formState.isSubmitting}
                        type="submit">
                        {t(`dashboard.${kind}.submit`)}
                    </PendingButton>
                </form>
            </CardContent>
        </Card>
    )
}
