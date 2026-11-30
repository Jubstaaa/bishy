import { Alert, Button, InputField, PinInputField } from '@bishy/ui/kit'
import { zodResolver } from '@hookform/resolvers/zod'
import { type ReactNode, useState } from 'react'
import { useForm } from 'react-hook-form'
import { Link } from 'react-router'
import { useLocalStorage } from 'usehooks-ts'
import { z } from 'zod'

import { PendingButton } from '../components/PendingButton'
import { t } from '../copy'
import { apiErrorMessage } from '../form/apiErrorMessage'
import { CheckboxFormField } from '../form/fields'
import { passwordToggleLabels } from '../kitLabels'
import { AuthLayout } from './AuthLayout'
import { EMPLOYEE_LOGIN_FIELDS, type LoginFields } from './loginFields'

interface LoginValues extends Credentials {
    remember: boolean
}

const REMEMBERED_USERNAME_KEY = 'bishy.login.username'

interface Credentials {
    password: string
    username: string
}

export function LoginPage({
    appName,
    completeLogin,
    description,
    fields = EMPLOYEE_LOGIN_FIELDS,
    footer,
    forgot,
    startLogin,
    title,
}: {
    appName: string
    completeLogin: (values: {
        otpCode: string
        password: string
    }) => Promise<unknown>
    description: string
    fields?: LoginFields
    footer?: ReactNode
    forgot?: { label: string; to: string }
    startLogin: (credentials: Credentials) => Promise<unknown>
    title: string
}) {
    const [credentials, setCredentials] = useState<Credentials>()
    const [error, setError] = useState<string>()
    return (
        <AuthLayout subtitle={appName}>
            <div className="flex flex-col gap-5">
                <div className="flex flex-col gap-1">
                    <h1 className="text-display-xs font-semibold text-ui-primary">
                        {credentials ? t('dashboard.login.otpTitle') : title}
                    </h1>
                    <p className="text-sm text-tertiary">
                        {credentials ? fields.otp.description : description}
                    </p>
                </div>
                {error ? <Alert tone="error">{error}</Alert> : null}
                {credentials ? (
                    <CodeStep
                        completeLogin={completeLogin}
                        credentials={credentials}
                        field={fields.otp}
                        onBack={() => {
                            setCredentials(undefined)
                            setError(undefined)
                        }}
                        onError={setError}
                    />
                ) : (
                    <CredentialsStep
                        fields={fields}
                        onError={setError}
                        onVerified={setCredentials}
                        startLogin={startLogin}
                    />
                )}
                {forgot && !credentials ? (
                    <Link
                        className="self-center rounded text-sm font-semibold text-brand-secondary outline-focus-ring hover:underline focus-visible:outline-2 focus-visible:outline-offset-2"
                        to={forgot.to}>
                        {forgot.label}
                    </Link>
                ) : null}
                {credentials ? null : footer}
            </div>
        </AuthLayout>
    )
}

function CodeStep({
    completeLogin,
    credentials,
    field,
    onBack,
    onError,
}: {
    completeLogin: (values: {
        otpCode: string
        password: string
    }) => Promise<unknown>
    credentials: Credentials
    field: LoginFields['otp']
    onBack: () => void
    onError: (message: string | undefined) => void
}) {
    const { control, formState, handleSubmit } = useForm({
        defaultValues: { otpCode: '' },
        resolver: zodResolver(z.object({ otpCode: field.schema })),
    })
    return (
        <form
            className="flex flex-col gap-4"
            noValidate
            onSubmit={event => {
                void handleSubmit(async ({ otpCode }) => {
                    onError(undefined)
                    try {
                        await completeLogin({
                            otpCode,
                            password: credentials.password,
                        })
                    } catch (error) {
                        onError(apiErrorMessage(error))
                    }
                })(event)
            }}>
            <PinInputField
                control={control}
                kind="sms"
                label={field.label}
                name="otpCode"
            />
            <div className="flex flex-col gap-2">
                <PendingButton
                    isPending={formState.isSubmitting}
                    size="lg"
                    type="submit">
                    {t('dashboard.login.verify')}
                </PendingButton>
                <Button color="tertiary" onClick={onBack} type="button">
                    {t('dashboard.login.back')}
                </Button>
            </div>
        </form>
    )
}

function CredentialsStep({
    fields,
    onError,
    onVerified,
    startLogin,
}: {
    fields: LoginFields
    onError: (message: string | undefined) => void
    onVerified: (credentials: Credentials) => void
    startLogin: (credentials: Credentials) => Promise<unknown>
}) {
    const [remembered, setRemembered, forget] = useLocalStorage(
        REMEMBERED_USERNAME_KEY,
        ''
    )
    const { control, formState, handleSubmit } = useForm<LoginValues>({
        defaultValues: {
            password: '',
            remember: remembered !== '',
            username: remembered,
        },
        resolver: zodResolver(
            z.object({
                password: fields.password.schema,
                remember: z.boolean(),
                username: fields.username.schema,
            })
        ),
    })
    return (
        <form
            className="flex flex-col gap-4"
            noValidate
            onSubmit={event => {
                void handleSubmit(async ({ remember, ...values }) => {
                    onError(undefined)
                    try {
                        await startLogin(values)
                        if (remember) setRemembered(values.username)
                        else forget()
                        onVerified(values)
                    } catch (error) {
                        onError(apiErrorMessage(error))
                    }
                })(event)
            }}>
            <InputField
                autoComplete={fields.username.autoComplete}
                control={control}
                inputMode={fields.username.inputMode}
                label={fields.username.label}
                name="username"
                size="lg"
            />
            {fields.password.pin ? (
                <PinInputField
                    control={control}
                    kind="pin"
                    label={fields.password.label}
                    name="password"
                    size="lg"
                />
            ) : (
                <InputField
                    autoComplete={fields.password.autoComplete}
                    control={control}
                    inputMode={fields.password.inputMode}
                    label={fields.password.label}
                    name="password"
                    passwordToggle={passwordToggleLabels}
                    size="lg"
                    type="password"
                />
            )}
            <CheckboxFormField
                control={control}
                label={t('dashboard.login.remember')}
                name="remember"
            />
            <PendingButton
                isPending={formState.isSubmitting}
                size="lg"
                type="submit">
                {t('dashboard.login.submit')}
            </PendingButton>
        </form>
    )
}
