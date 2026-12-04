import { Button } from '@bishy/ui/components/button'
import { zodResolver } from '@hookform/resolvers/zod'
import { type ReactNode, useState } from 'react'
import { useForm } from 'react-hook-form'
import { Link } from 'react-router'
import { useLocalStorage } from 'usehooks-ts'
import { z } from 'zod'

import { StatusAlert } from '../components/status-alert'
import { t } from '../copy'
import { apiErrorMessage } from '../form/api-error-message'
import { CheckboxFormField, TextFormField } from '../form/fields'
import { CodeField, SubmitButton } from './auth-fields'
import { AuthLayout } from './auth-layout'
import { EMPLOYEE_LOGIN_FIELDS, type LoginFields } from './login-fields'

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
        <AuthLayout
            description={credentials ? fields.otp.description : description}
            subtitle={appName}
            title={credentials ? t('dashboard.login.otpTitle') : title}>
            {error ? <StatusAlert tone="error">{error}</StatusAlert> : null}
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
                <Button asChild className="self-center" variant="link">
                    <Link to={forgot.to}>{forgot.label}</Link>
                </Button>
            ) : null}
            {credentials ? null : footer}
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
            <CodeField control={control} label={field.label} name="otpCode" />
            <div className="flex flex-col gap-2">
                <SubmitButton isPending={formState.isSubmitting}>
                    {t('dashboard.login.verify')}
                </SubmitButton>
                <Button onClick={onBack} type="button" variant="ghost">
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
            <TextFormField
                autoComplete={fields.username.autoComplete}
                control={control}
                inputMode={fields.username.inputMode}
                label={fields.username.label}
                name="username"
            />
            <TextFormField
                autoComplete={fields.password.autoComplete}
                control={control}
                inputMode={fields.password.inputMode}
                label={fields.password.label}
                name="password"
                type="password"
            />
            <CheckboxFormField
                control={control}
                label={t('dashboard.login.remember')}
                name="remember"
            />
            <SubmitButton isPending={formState.isSubmitting}>
                {t('dashboard.login.submit')}
            </SubmitButton>
        </form>
    )
}
