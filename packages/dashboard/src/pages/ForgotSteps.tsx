import { Button } from '@bishy/ui/components/button'
import { zodResolver } from '@hookform/resolvers/zod'
import { useForm } from 'react-hook-form'
import { z } from 'zod'

import type { ForgotUsernameField, SecretKind } from './forgotTypes'

import { PendingButton } from '../components/PendingButton'
import { t } from '../copy'
import { CodeFormField } from '../form/CodeFormField'
import { TextFormField } from '../form/fields'
import { useCountdown } from './useCountdown'

const CODE_LENGTH = 6
const RESEND_SECONDS = 60
const MIN_PASSWORD = 6
const MAX_PASSWORD = 16

const codeSchema = z.object({
    otpCode: z
        .string()
        .regex(
            new RegExp(`^\\d{${String(CODE_LENGTH)}}$`),
            t('dashboard.forgot.codeFormat')
        ),
})

export function CodeStep({
    onBack,
    onResend,
    onSubmit,
}: {
    onBack: () => void
    onResend: () => Promise<void>
    onSubmit: (otpCode: string) => Promise<void>
}) {
    const { remaining, restart } = useCountdown(RESEND_SECONDS)
    const { control, formState, handleSubmit } = useForm({
        defaultValues: { otpCode: '' },
        resolver: zodResolver(codeSchema),
    })
    return (
        <form
            className="flex flex-col gap-4"
            noValidate
            onSubmit={event => {
                void handleSubmit(({ otpCode }) => onSubmit(otpCode))(event)
            }}>
            <CodeFormField
                control={control}
                kind="otp"
                label={t('dashboard.forgot.code')}
                name="otpCode"
            />
            <PendingButton isPending={formState.isSubmitting} type="submit">
                {t('dashboard.forgot.verify')}
            </PendingButton>
            <div className="flex flex-wrap items-center justify-between gap-2">
                <Button onClick={onBack} type="button" variant="ghost">
                    {t('dashboard.login.back')}
                </Button>
                <Button
                    disabled={remaining > 0}
                    onClick={() => {
                        void onResend().then(restart)
                    }}
                    type="button"
                    variant="outline">
                    {remaining > 0
                        ? t('dashboard.forgot.resendIn', {
                              seconds: String(remaining),
                          })
                        : t('dashboard.forgot.resend')}
                </Button>
            </div>
        </form>
    )
}

export function IdentityStep({
    field,
    onSubmit,
}: {
    field: ForgotUsernameField
    onSubmit: (username: string) => Promise<void>
}) {
    const { control, formState, handleSubmit } = useForm({
        defaultValues: { username: '' },
        resolver: zodResolver(z.object({ username: field.schema })),
    })
    return (
        <form
            className="flex flex-col gap-4"
            noValidate
            onSubmit={event => {
                void handleSubmit(({ username }) => onSubmit(username))(event)
            }}>
            <TextFormField
                autoComplete={field.autoComplete}
                control={control}
                inputMode={field.inputMode}
                label={field.label}
                name="username"
            />
            <PendingButton isPending={formState.isSubmitting} type="submit">
                {t('dashboard.forgot.sendCode')}
            </PendingButton>
        </form>
    )
}

export function SecretStep({
    kind,
    onSubmit,
}: {
    kind: SecretKind
    onSubmit: (secret: string) => Promise<void>
}) {
    const { control, formState, handleSubmit } = useForm({
        defaultValues: { secret: '', secretVerify: '' },
        resolver: zodResolver(secretSchema(kind)),
    })
    const field = (name: 'secret' | 'secretVerify', label: string) =>
        kind === 'pin' ? (
            <CodeFormField
                control={control}
                kind="pin"
                label={label}
                name={name}
            />
        ) : (
            <TextFormField
                autoComplete="new-password"
                control={control}
                label={label}
                name={name}
                type="password"
            />
        )
    return (
        <form
            className="flex flex-col gap-4"
            noValidate
            onSubmit={event => {
                void handleSubmit(({ secret }) => onSubmit(secret))(event)
            }}>
            {field('secret', t(`dashboard.${kind}.new`))}
            {field('secretVerify', t(`dashboard.${kind}.verify`))}
            <PendingButton isPending={formState.isSubmitting} type="submit">
                {t(`dashboard.forgot.${kind}.submit`)}
            </PendingButton>
        </form>
    )
}

function secretSchema(kind: SecretKind) {
    const secret =
        kind === 'pin'
            ? z.string().regex(/^\d{6}$/, t('dashboard.pin.format'))
            : z
                  .string()
                  .min(MIN_PASSWORD, t('dashboard.forgot.passwordLength'))
                  .max(MAX_PASSWORD, t('dashboard.forgot.passwordLength'))
    return z
        .object({ secret, secretVerify: z.string() })
        .refine(values => values.secret === values.secretVerify, {
            error: t(`dashboard.${kind}.mismatch`),
            path: ['secretVerify'],
        })
}
