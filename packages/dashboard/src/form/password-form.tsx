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

import { PendingButton } from '../components/pending-button'
import { t } from '../copy'
import { notify } from '../notify'
import { apiErrorMessage } from './api-error-message'
import { TextFormField } from './fields'
import { PinField } from './kit-fields'
import { secretSchemas } from './secret-schemas'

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
    const fields = [
        { label: t(`dashboard.${kind}.current`), name: 'currentPassword' },
        { label: t(`dashboard.${kind}.new`), name: 'newPassword' },
        { label: t(`dashboard.${kind}.verify`), name: 'newPasswordVerify' },
    ] as const
    return (
        <Card>
            <CardHeader>
                <CardTitle>
                    <h2>{t(`dashboard.${kind}.title`)}</h2>
                </CardTitle>
            </CardHeader>
            <CardContent>
                <form
                    className="flex max-w-sm flex-col gap-4"
                    noValidate
                    onSubmit={event => {
                        void submit(event)
                    }}>
                    {fields.map(({ label, name }) =>
                        kind === 'pin' ? (
                            <PinField
                                autoComplete="off"
                                control={control}
                                key={name}
                                label={label}
                                name={name}
                            />
                        ) : (
                            <TextFormField
                                autoComplete="off"
                                control={control}
                                key={name}
                                label={label}
                                name={name}
                                type="password"
                            />
                        )
                    )}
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
