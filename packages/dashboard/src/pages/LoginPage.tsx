import { Alert, Button, Card } from '@heroui/react'
import { zodResolver } from '@hookform/resolvers/zod'
import { useLogin } from '@refinedev/core'
import { useState } from 'react'
import { useForm } from 'react-hook-form'
import { z } from 'zod'

import { t } from '../copy'
import { TextFormField } from '../form/fields'

interface Credentials {
    password: string
    username: string
}

const credentialsSchema = z.object({
    password: z.string().min(1, t('dashboard.login.required')),
    username: z.string().min(1, t('dashboard.login.required')),
})

const codeSchema = z.object({
    otpCode: z.string().min(1, t('dashboard.login.required')),
})

export function LoginPage({
    description,
    startLogin,
    title,
}: {
    description: string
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
                        {credentials
                            ? t('dashboard.login.otpDescription')
                            : description}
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
                            credentials={credentials}
                            onBack={() => {
                                setCredentials(undefined)
                                setError(undefined)
                            }}
                            onError={setError}
                        />
                    ) : (
                        <CredentialsStep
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
    credentials,
    onBack,
    onError,
}: {
    credentials: Credentials
    onBack: () => void
    onError: (message: string | undefined) => void
}) {
    const { mutate: login } = useLogin<{ otpCode: string; password: string }>()
    const { control, formState, handleSubmit } = useForm({
        defaultValues: { otpCode: '' },
        resolver: zodResolver(codeSchema),
    })
    return (
        <form
            className="flex flex-col gap-4"
            noValidate
            onSubmit={event => {
                void handleSubmit(({ otpCode }) => {
                    onError(undefined)
                    login({ otpCode, password: credentials.password })
                })(event)
            }}>
            <TextFormField
                control={control}
                inputMode="decimal"
                label={t('dashboard.login.otpCode')}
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
    onError,
    onVerified,
    startLogin,
}: {
    onError: (message: string | undefined) => void
    onVerified: (credentials: Credentials) => void
    startLogin: (credentials: Credentials) => Promise<unknown>
}) {
    const { control, formState, handleSubmit } = useForm<Credentials>({
        defaultValues: { password: '', username: '' },
        resolver: zodResolver(credentialsSchema),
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
                control={control}
                inputMode="email"
                label={t('dashboard.login.username')}
                name="username"
                variant="secondary"
            />
            <TextFormField
                control={control}
                label={t('dashboard.login.password')}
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
