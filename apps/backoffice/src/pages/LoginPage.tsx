import { TextFormField } from '@bishy/dashboard'
import { Alert, Button, Card } from '@heroui/react'
import { zodResolver } from '@hookform/resolvers/zod'
import { useLogin } from '@refinedev/core'
import { useState } from 'react'
import { useForm } from 'react-hook-form'
import { z } from 'zod'

import { t } from '@/copy'

interface Credentials {
    password: string
    username: string
}

const credentialsSchema = z.object({
    password: z.string().min(1, t('backoffice.login.required')),
    username: z.string().min(1, t('backoffice.login.required')),
})

const codeSchema = z.object({
    otpCode: z.string().min(1, t('backoffice.login.required')),
})

export function LoginPage({
    startLogin,
}: {
    startLogin: (credentials: Credentials) => Promise<unknown>
}) {
    const [credentials, setCredentials] = useState<Credentials>()
    const [error, setError] = useState<string>()
    return (
        <main className="grid min-h-dvh place-items-center bg-background p-4 text-foreground">
            <Card className="w-full max-w-sm">
                <Card.Header>
                    <h1 className="text-lg font-semibold">
                        {t(
                            credentials
                                ? 'backoffice.login.otpTitle'
                                : 'backoffice.login.title'
                        )}
                    </h1>
                    <Card.Description>
                        {t(
                            credentials
                                ? 'backoffice.login.otpDescription'
                                : 'backoffice.login.description'
                        )}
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
                    login(
                        { otpCode, password: credentials.password },
                        {
                            onSuccess: result => {
                                if (!result.success)
                                    onError(result.error?.message)
                            },
                        }
                    )
                })(event)
            }}>
            <TextFormField
                control={control}
                inputMode="decimal"
                label={t('backoffice.login.otpCode')}
                name="otpCode"
                variant="secondary"
            />
            <div className="flex gap-2">
                <Button isPending={formState.isSubmitting} type="submit">
                    {t('backoffice.login.verify')}
                </Button>
                <Button onPress={onBack} variant="tertiary">
                    {t('backoffice.login.back')}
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
                label={t('backoffice.login.username')}
                name="username"
                variant="secondary"
            />
            <TextFormField
                control={control}
                label={t('backoffice.login.password')}
                name="password"
                type="password"
                variant="secondary"
            />
            <Button isPending={formState.isSubmitting} type="submit">
                {t('backoffice.login.submit')}
            </Button>
        </form>
    )
}

function messageOf(error: unknown): string {
    return error instanceof Error ? error.message : String(error)
}
