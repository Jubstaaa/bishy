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
import { z } from 'zod'

import { PendingButton } from '../components/PendingButton'
import { t } from '../copy'
import { notify } from '../notify'
import { TextFormField } from './fields'

export type SecretKind = 'password' | 'pin'

const required = z.string().min(1, t('dashboard.password.required'))
const pin = z.string().regex(/^\d{6}$/, t('dashboard.pin.format'))

const schemas = {
    password: zUserChangePasswordModel.extend({
        currentPassword: required,
        newPassword: required,
        newPasswordVerify: required,
    }),
    pin: zUserChangePasswordModel.extend({
        currentPassword: pin,
        newPassword: pin,
        newPasswordVerify: pin,
    }),
} as const

type Values = z.infer<typeof zUserChangePasswordModel>

const EMPTY: Values = {
    currentPassword: '',
    newPassword: '',
    newPasswordVerify: '',
}

export function PasswordForm({ kind = 'password' }: { kind?: SecretKind }) {
    const { mutateAsync } = useMutation(commonUserChangePasswordMutation())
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
        } catch (error) {
            notify({
                message: error instanceof Error ? error.message : String(error),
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
