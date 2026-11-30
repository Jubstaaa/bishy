import { Alert, AlertDescription } from '@bishy/ui/components/alert'
import { Button } from '@bishy/ui/components/button'
import {
    Dialog,
    DialogContent,
    DialogDescription,
    DialogFooter,
    DialogHeader,
    DialogTitle,
} from '@bishy/ui/components/dialog'
import { zodResolver } from '@hookform/resolvers/zod'
import { useMutation } from '@tanstack/react-query'
import { useSyncExternalStore } from 'react'
import { useForm } from 'react-hook-form'
import { z } from 'zod'

import type { SessionServices } from '../app/services'
import type { SecretKind } from '../form/PasswordForm'

import { PendingButton } from '../components/PendingButton'
import { t } from '../copy'
import { TextFormField } from '../form/fields'
import { secretSchemas } from '../form/secretSchemas'
import { useSignOut } from './useSignOut'

type ReauthServices = Pick<SessionServices, 'queryClient' | 'session'>

export function ReauthDialog({
    secret,
    services,
}: {
    secret: SecretKind
    services: ReauthServices
}) {
    const { reauth } = services.session
    const state = useSyncExternalStore(reauth.subscribe, reauth.getState)
    const signOut = useSignOut(services)
    return (
        <Dialog open={state.status !== 'idle'}>
            <DialogContent
                onEscapeKeyDown={event => {
                    event.preventDefault()
                }}
                onInteractOutside={event => {
                    event.preventDefault()
                }}
                showCloseButton={false}>
                {state.status === 'password' ? (
                    <PasswordStep
                        onSignOut={signOut}
                        secret={secret}
                        submit={reauth.submitPassword}
                        tries={state.tries}
                    />
                ) : (
                    <RetryStep onRetry={reauth.retry} />
                )}
            </DialogContent>
        </Dialog>
    )
}

function PasswordStep({
    onSignOut,
    secret,
    submit,
    tries,
}: {
    onSignOut: () => void
    secret: SecretKind
    submit: (password: string) => Promise<void>
    tries: number
}) {
    const { error, isPending, mutateAsync, reset } = useMutation({
        meta: { silent: true },
        mutationFn: submit,
    })
    const {
        control,
        handleSubmit,
        reset: resetForm,
    } = useForm({
        defaultValues: { password: '' },
        resolver: zodResolver(z.object({ password: secretSchemas[secret] })),
    })
    const showHint = tries > 0 && tries % 2 === 0
    return (
        <form
            className="grid gap-4"
            noValidate
            onSubmit={event => {
                void handleSubmit(async ({ password }) => {
                    reset()
                    try {
                        await mutateAsync(password)
                    } catch {
                        resetForm()
                    }
                })(event)
            }}>
            <DialogHeader>
                <DialogTitle>{t('dashboard.reauth.title')}</DialogTitle>
                <DialogDescription>
                    {t(`dashboard.reauth.${secret}.description`)}
                </DialogDescription>
            </DialogHeader>
            {error ? (
                <Alert variant="destructive">
                    <AlertDescription>
                        {error.message}
                        {showHint ? (
                            <> {t(`dashboard.reauth.${secret}.hint`)}</>
                        ) : null}
                    </AlertDescription>
                </Alert>
            ) : null}
            <TextFormField
                autoComplete="current-password"
                control={control}
                inputMode={secret === 'pin' ? 'numeric' : 'text'}
                label={t(`dashboard.reauth.${secret}.label`)}
                name="password"
                type="password"
            />
            <DialogFooter>
                <Button onClick={onSignOut} type="button" variant="ghost">
                    {t('dashboard.reauth.signOut')}
                </Button>
                <PendingButton isPending={isPending} type="submit">
                    {t('dashboard.reauth.submit')}
                </PendingButton>
            </DialogFooter>
        </form>
    )
}

function RetryStep({ onRetry }: { onRetry: () => void }) {
    return (
        <>
            <DialogHeader>
                <DialogTitle>{t('dashboard.reauth.retryTitle')}</DialogTitle>
                <DialogDescription>
                    {t('dashboard.reauth.retryDescription')}
                </DialogDescription>
            </DialogHeader>
            <DialogFooter>
                <Button onClick={onRetry} type="button">
                    {t('dashboard.reauth.retry')}
                </Button>
            </DialogFooter>
        </>
    )
}
