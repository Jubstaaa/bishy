import { Button } from '@bishy/ui/components/button'
import { CircleCheck } from 'lucide-react'
import { useState } from 'react'
import { Link } from 'react-router'

import type { ForgotApi, ForgotUsernameField, SecretKind } from './forgot-types'

import { StatusAlert } from '../components/status-alert'
import { t } from '../copy'
import { LOGIN_PATH } from '../session/paths'
import { AuthLayout } from './auth-layout'
import { CodeStep, IdentityStep, SecretStep } from './forgot-steps'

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
        <AuthLayout
            description={hintOf(stage, kind, username)}
            subtitle={appName}
            title={t(`dashboard.forgot.${kind}.title`)}>
            {error ? <StatusAlert tone="error">{error}</StatusAlert> : null}
            {stage === 'identity' ? (
                <IdentityStep
                    field={username}
                    onSubmit={async value => {
                        await run(() => api.request(value), 'code').catch(
                            () => undefined
                        )
                    }}
                />
            ) : null}
            {stage === 'code' ? (
                <CodeStep
                    onBack={restart}
                    onResend={() => run(api.resend).catch(() => undefined)}
                    onSubmit={async code => {
                        await run(() => api.verify(code), 'secret').catch(
                            () => undefined
                        )
                    }}
                />
            ) : null}
            {stage === 'secret' ? (
                <SecretStep
                    kind={kind}
                    onSubmit={async secret => {
                        try {
                            await run(() => api.reset(secret), 'done')
                        } catch {
                            restart()
                        }
                    }}
                />
            ) : null}
            {stage === 'done' ? <DoneStep kind={kind} /> : null}
        </AuthLayout>
    )
}

function DoneStep({ kind }: { kind: SecretKind }) {
    return (
        <div className="flex flex-col items-center gap-3 text-center">
            <CircleCheck aria-hidden="true" className="size-10 text-brand" />
            <p role="status">{t(`dashboard.forgot.${kind}.success`)}</p>
            <Button asChild className="w-full" size="lg">
                <Link to={LOGIN_PATH}>{t('dashboard.forgot.toLogin')}</Link>
            </Button>
        </div>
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
