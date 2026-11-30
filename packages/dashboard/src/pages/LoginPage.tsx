import { Alert, AlertDescription } from '@bishy/ui/components/alert'
import { Button } from '@bishy/ui/components/button'
import {
    Card,
    CardContent,
    CardDescription,
    CardHeader,
} from '@bishy/ui/components/card'
import { zodResolver } from '@hookform/resolvers/zod'
import { type ReactNode, useState } from 'react'
import { useForm } from 'react-hook-form'
import { Link } from 'react-router'
import { useLocalStorage } from 'usehooks-ts'
import { z } from 'zod'

import { PendingButton } from '../components/PendingButton'
import { t } from '../copy'
import { apiErrorMessage } from '../form/apiErrorMessage'
import { CheckboxFormField, TextFormField } from '../form/fields'
import { EMPLOYEE_LOGIN_FIELDS, type LoginFields } from './loginFields'

interface Credentials {
    password: string
    username: string
}

interface LoginValues extends Credentials {
    remember: boolean
}

const REMEMBERED_USERNAME_KEY = 'bishy.login.username'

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
        <main className="grid min-h-dvh place-items-center bg-muted/40 p-4 text-foreground">
            <div className="flex w-full max-w-sm flex-col gap-6">
                <p className="flex items-center justify-center gap-2 text-lg font-semibold">
                    <span
                        aria-hidden="true"
                        className="grid size-9 place-items-center rounded-xl bg-primary font-bold text-primary-foreground">
                        {appName.charAt(0)}
                    </span>
                    {appName}
                </p>
                <Card>
                    <CardHeader>
                        <h1 className="text-xl leading-snug font-semibold">
                            {credentials
                                ? t('dashboard.login.otpTitle')
                                : title}
                        </h1>
                        <CardDescription>
                            {credentials ? fields.otp.description : description}
                        </CardDescription>
                    </CardHeader>
                    <CardContent className="flex flex-col gap-4">
                        {error ? (
                            <Alert variant="destructive">
                                <AlertDescription>{error}</AlertDescription>
                            </Alert>
                        ) : null}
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
                                className="self-center rounded text-sm font-medium text-primary outline-none focus-visible:ring-2 focus-visible:ring-ring"
                                to={forgot.to}>
                                {forgot.label}
                            </Link>
                        ) : null}
                    </CardContent>
                </Card>
                {credentials ? null : footer}
            </div>
        </main>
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
            <TextFormField
                autoComplete="one-time-code"
                control={control}
                inputMode={field.inputMode}
                label={field.label}
                name="otpCode"
            />
            <div className="flex gap-2">
                <PendingButton isPending={formState.isSubmitting} type="submit">
                    {t('dashboard.login.verify')}
                </PendingButton>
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
            <PendingButton isPending={formState.isSubmitting} type="submit">
                {t('dashboard.login.submit')}
            </PendingButton>
        </form>
    )
}
