import { Alert, Button, Card } from '@heroui/react'
import { zodResolver } from '@hookform/resolvers/zod'
import { useState } from 'react'
import { useForm } from 'react-hook-form'
import { z } from 'zod'

import { t } from '../copy'
import { TextFormField } from '../form/fields'
import { EMPLOYEE_LOGIN_FIELDS, type LoginFields } from './loginFields'

interface Credentials {
    password: string
    username: string
}

export function LoginPage({
    completeLogin,
    description,
    fields = EMPLOYEE_LOGIN_FIELDS,
    startLogin,
    title,
}: {
    completeLogin: (values: {
        otpCode: string
        password: string
    }) => Promise<unknown>
    description: string
    fields?: LoginFields
    startLogin: (credentials: Credentials) => Promise<unknown>
    title: string
}) {
    const [credentials, setCredentials] = useState<Credentials>()
    const [error, setError] = useState<string>()
    return (
        <main className="grid min-h-dvh place-items-center bg-background p-4 text-foreground">
            <Card className="w-full max-w-sm">
                <Card.Header>
                    <h1 className="text-lg font-semibold">
                        {credentials ? t('dashboard.login.otpTitle') : title}
                    </h1>
                    <Card.Description>
                        {credentials ? fields.otp.description : description}
                    </Card.Description>
                </Card.Header>
                <Card.Content className="flex flex-col gap-4">
                    {error ? (
                        <Alert status="danger">
                            <Alert.Content>
                                <Alert.Description>{error}</Alert.Description>
                            </Alert.Content>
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
                </Card.Content>
            </Card>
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
                        onError(messageOf(error))
                    }
                })(event)
            }}>
            <TextFormField
                autoComplete="one-time-code"
                control={control}
                inputMode={field.inputMode}
                label={field.label}
                name="otpCode"
                variant="secondary"
            />
            <div className="flex gap-2">
                <Button isPending={formState.isSubmitting} type="submit">
                    {t('dashboard.login.verify')}
                </Button>
                <Button onPress={onBack} variant="tertiary">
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
    const { control, formState, handleSubmit } = useForm<Credentials>({
        defaultValues: { password: '', username: '' },
        resolver: zodResolver(
            z.object({
                password: fields.password.schema,
                username: fields.username.schema,
            })
        ),
    })
    return (
        <form
            className="flex flex-col gap-4"
            noValidate
            onSubmit={event => {
                void handleSubmit(async values => {
                    onError(undefined)
                    try {
                        await startLogin(values)
                        onVerified(values)
                    } catch (error) {
                        onError(messageOf(error))
                    }
                })(event)
            }}>
            <TextFormField
                autoComplete={fields.username.autoComplete}
                control={control}
                inputMode={fields.username.inputMode}
                label={fields.username.label}
                name="username"
                variant="secondary"
            />
            <TextFormField
                autoComplete={fields.password.autoComplete}
                control={control}
                inputMode={fields.password.inputMode}
                label={fields.password.label}
                name="password"
                type="password"
                variant="secondary"
            />
            <Button isPending={formState.isSubmitting} type="submit">
                {t('dashboard.login.submit')}
            </Button>
        </form>
    )
}

function messageOf(error: unknown): string {
    return error instanceof Error ? error.message : String(error)
}
