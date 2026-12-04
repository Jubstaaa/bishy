import { Button } from '@bishy/ui/components/button'
import {
    Dialog,
    InputField,
    Modal,
    ModalOverlay,
    PinInputField,
} from '@bishy/ui/kit'
import { zodResolver } from '@hookform/resolvers/zod'
import { useMutation } from '@tanstack/react-query'
import { useSyncExternalStore } from 'react'
import { useForm } from 'react-hook-form'
import { z } from 'zod'

import type { SessionServices } from '../app/services'
import type { SecretKind } from '../form/PasswordForm'

import { PendingButton } from '../components/PendingButton'
import { StatusAlert } from '../components/StatusAlert'
import { t } from '../copy'
import { secretSchemas } from '../form/secretSchemas'
import { passwordToggleLabels } from '../kitLabels'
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
        <ModalOverlay
            isDismissable={false}
            isKeyboardDismissDisabled
            isOpen={state.status !== 'idle'}>
            <Modal className="max-w-110">
                <Dialog
                    aria-label={t(
                        state.status === 'password'
                            ? 'dashboard.reauth.title'
                            : 'dashboard.reauth.retryTitle'
                    )}>
                    <div className="flex flex-col gap-5 p-6">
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
                    </div>
                </Dialog>
            </Modal>
        </ModalOverlay>
    )
}

function DialogHeading({
    description,
    title,
}: {
    description: string
    title: string
}) {
    return (
        <div className="flex flex-col gap-1">
            <h2 className="text-lg font-semibold text-ui-primary">{title}</h2>
            <p className="text-sm text-tertiary">{description}</p>
        </div>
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
            className="flex flex-col gap-5"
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
            <DialogHeading
                description={t(`dashboard.reauth.${secret}.description`)}
                title={t('dashboard.reauth.title')}
            />
            {error ? (
                <StatusAlert tone="error">
                    {error.message}
                    {showHint ? (
                        <> {t(`dashboard.reauth.${secret}.hint`)}</>
                    ) : null}
                </StatusAlert>
            ) : null}
            {secret === 'pin' ? (
                <PinInputField
                    control={control}
                    kind="pin"
                    label={t('dashboard.reauth.pin.label')}
                    name="password"
                    size="sm"
                />
            ) : (
                <InputField
                    autoComplete="current-password"
                    control={control}
                    label={t('dashboard.reauth.password.label')}
                    name="password"
                    passwordToggle={passwordToggleLabels}
                    type="password"
                />
            )}
            <div className="grid grid-cols-2 gap-3">
                <Button
                    onClick={onSignOut}
                    size="lg"
                    type="button"
                    variant="outline">
                    {t('dashboard.reauth.signOut')}
                </Button>
                <PendingButton isPending={isPending} size="lg" type="submit">
                    {t('dashboard.reauth.submit')}
                </PendingButton>
            </div>
        </form>
    )
}

function RetryStep({ onRetry }: { onRetry: () => void }) {
    return (
        <>
            <DialogHeading
                description={t('dashboard.reauth.retryDescription')}
                title={t('dashboard.reauth.retryTitle')}
            />
            <Button onClick={onRetry} size="lg" type="button">
                {t('dashboard.reauth.retry')}
            </Button>
        </>
    )
}
