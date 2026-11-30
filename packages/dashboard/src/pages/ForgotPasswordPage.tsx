import { Alert, AlertDescription } from '@bishy/ui/components/alert'
import {
    Card,
    CardContent,
    CardDescription,
    CardHeader,
} from '@bishy/ui/components/card'
import { CircleCheck } from 'lucide-react'
import { useState } from 'react'

import type { ForgotApi, ForgotUsernameField, SecretKind } from './forgotTypes'

import { LinkButton } from '../components/LinkButton'
import { t } from '../copy'
import { LOGIN_PATH } from '../session/paths'
import { CodeStep, IdentityStep, SecretStep } from './ForgotSteps'

type Stage = 'code' | 'done' | 'identity' | 'secret'

export function ForgotPasswordPage({
    api,
    appName,
    kind,
    username,
}: {
    api: ForgotApi
    appName: string
    kind: SecretKind
    username: ForgotUsernameField
}) {
    const [stage, setStage] = useState<Stage>('identity')
    const [identity, setIdentity] = useState('')
    const [error, setError] = useState<string>()
    const run = async (action: () => Promise<unknown>, next?: Stage) => {
        setError(undefined)
        try {
            await action()
            if (next) setStage(next)
        } catch (failure) {
            setError(messageOf(failure))
            throw failure
        }
    }
    const restart = () => {
        setStage('identity')
    }
    return (
        <main className="grid min-h-dvh place-items-center bg-muted/40 p-4 text-foreground">
            <div className="flex w-full max-w-sm flex-col gap-6">
                <p className="text-center text-lg font-semibold">{appName}</p>
                <Card>
                    <CardHeader>
                        <h1 className="text-xl leading-snug font-semibold">
                            {t(`dashboard.forgot.${kind}.title`)}
                        </h1>
                        <CardDescription>
                            {hintOf(stage, kind, username)}
                        </CardDescription>
                    </CardHeader>
                    <CardContent className="flex flex-col gap-4">
                        {error ? <ErrorAlert message={error} /> : null}
                        {stage === 'identity' ? (
                            <IdentityStep
                                field={username}
                                onSubmit={async value => {
                                    await run(
                                        () => api.request(value),
                                        'code'
                                    ).then(
                                        () => {
                                            setIdentity(value)
                                        },
                                        () => undefined
                                    )
                                }}
                            />
                        ) : null}
                        {stage === 'code' ? (
                            <CodeStep
                                onBack={restart}
                                onResend={() =>
                                    run(() => api.request(identity)).catch(
                                        () => undefined
                                    )
                                }
                                onSubmit={async code => {
                                    await run(
                                        () => api.verify(code),
                                        'secret'
                                    ).catch(() => undefined)
                                }}
                            />
                        ) : null}
                        {stage === 'secret' ? (
                            <SecretStep
                                kind={kind}
                                onSubmit={async secret => {
                                    try {
                                        await run(
                                            () => api.reset(secret),
                                            'done'
                                        )
                                    } catch {
                                        restart()
                                    }
                                }}
                            />
                        ) : null}
                        {stage === 'done' ? <DoneStep kind={kind} /> : null}
                    </CardContent>
                </Card>
            </div>
        </main>
    )
}

function DoneStep({ kind }: { kind: SecretKind }) {
    return (
        <div className="flex flex-col items-center gap-3 text-center">
            <CircleCheck aria-hidden="true" className="size-10 text-success" />
            <p role="status">{t(`dashboard.forgot.${kind}.success`)}</p>
            <LinkButton to={LOGIN_PATH} variant="default">
                {t('dashboard.forgot.toLogin')}
            </LinkButton>
        </div>
    )
}

function ErrorAlert({ message }: { message: string }) {
    return (
        <Alert variant="destructive">
            <AlertDescription role="alert">{message}</AlertDescription>
        </Alert>
    )
}

function hintOf(
    stage: Stage,
    kind: SecretKind,
    username: ForgotUsernameField
): null | string {
    if (stage === 'code') return username.codeDescription
    if (stage === 'secret') return t(`dashboard.forgot.${kind}.secretHint`)
    if (stage === 'done') return null
    return t('dashboard.forgot.identityHint')
}

function messageOf(error: unknown): string {
    return error instanceof Error ? error.message : t('dashboard.forgot.error')
}
